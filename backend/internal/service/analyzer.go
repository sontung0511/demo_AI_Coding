package service

import (
	"context"
	"fmt"
	"log"
	"sync"
	"time"

	"ai-repo-explainer/internal/model"
)

// cacheEntry holds a cached analysis result with an expiry.
type cacheEntry struct {
	result    *model.AnalyzeResponse
	cachedAt  time.Time
}

// cacheTTL defines how long a cached result is considered fresh.
const cacheTTL = 30 * time.Minute

// llmTimeout is the maximum time we allow for the full clone + LLM call,
// independent of the HTTP request context (which may have a shorter timeout).
const llmTimeout = 3 * time.Minute

// Analyzer orchestrates the full repository analysis pipeline.
type Analyzer struct {
	llm   *LLMClient
	mu    sync.Mutex
	cache map[string]*cacheEntry
}

// NewAnalyzer creates a new Analyzer with the given OpenAI API key.
func NewAnalyzer(apiKey string) *Analyzer {
	return &Analyzer{
		llm:   NewLLMClient(apiKey),
		cache: make(map[string]*cacheEntry),
	}
}

// Analyze runs the full pipeline: clone → extract → explain.
// Results are cached per repo URL for cacheTTL to avoid redundant clones and LLM calls.
func (a *Analyzer) Analyze(_ context.Context, repoURL string) (*model.AnalyzeResponse, error) {
	// Check cache first.
	if hit := a.fromCache(repoURL); hit != nil {
		log.Printf("[cache hit] %s", repoURL)
		return hit, nil
	}

	// Use a fresh background context with a generous timeout so the HTTP
	// server's read/write deadline never cancels the OpenAI call.
	ctx, cancel := context.WithTimeout(context.Background(), llmTimeout)
	defer cancel()

	log.Printf("[clone] %s", repoURL)

	// Step 1: Clone and extract repository context.
	repoCtx, err := CloneAndExtract(repoURL)
	if err != nil {
		return nil, fmt.Errorf("repository extraction failed: %w", err)
	}

	log.Printf("[llm] calling OpenAI for %s", repoURL)

	// Step 2: Call LLM to generate explanation.
	result, err := a.llm.Explain(ctx, repoCtx)
	if err != nil {
		return nil, fmt.Errorf("LLM explanation failed: %w", err)
	}

	// Step 3: Ensure project name is set from repo URL if LLM left it blank.
	if result.ProjectName == "" {
		result.ProjectName = repoCtx.ProjectName
	}

	// Store in cache.
	a.storeCache(repoURL, result)
	log.Printf("[done] %s — cached for %s", repoURL, cacheTTL)

	return result, nil
}

func (a *Analyzer) fromCache(repoURL string) *model.AnalyzeResponse {
	a.mu.Lock()
	defer a.mu.Unlock()
	entry, ok := a.cache[repoURL]
	if !ok {
		return nil
	}
	if time.Since(entry.cachedAt) > cacheTTL {
		delete(a.cache, repoURL)
		return nil
	}
	return entry.result
}

func (a *Analyzer) storeCache(repoURL string, result *model.AnalyzeResponse) {
	a.mu.Lock()
	defer a.mu.Unlock()
	a.cache[repoURL] = &cacheEntry{result: result, cachedAt: time.Now()}
}
