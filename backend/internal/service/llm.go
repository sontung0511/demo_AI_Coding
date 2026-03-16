package service

import (
	"context"
	"encoding/json"
	"fmt"
	"strings"

	openai "github.com/sashabaranov/go-openai"

	"ai-repo-explainer/internal/model"
)

// LLMClient wraps the OpenAI client.
type LLMClient struct {
	client *openai.Client
}

// NewLLMClient creates a new LLMClient.
func NewLLMClient(apiKey string) *LLMClient {
	return &LLMClient{
		client: openai.NewClient(apiKey),
	}
}

// Explain sends the repository context to OpenAI and returns a structured analysis.
func (l *LLMClient) Explain(ctx context.Context, repoCtx *RepoContext) (*model.AnalyzeResponse, error) {
	prompt := buildPrompt(repoCtx)

	resp, err := l.client.CreateChatCompletion(ctx, openai.ChatCompletionRequest{
		Model: "gpt-4o-mini",
		Messages: []openai.ChatCompletionMessage{
			{
				Role:    openai.ChatMessageRoleSystem,
				Content: systemPrompt(),
			},
			{
				Role:    openai.ChatMessageRoleUser,
				Content: prompt,
			},
		},
		Temperature: 0.2,
	})
	if err != nil {
		return nil, fmt.Errorf("openai request failed: %w", err)
	}

	if len(resp.Choices) == 0 {
		return nil, fmt.Errorf("openai returned no choices")
	}

	raw := resp.Choices[0].Message.Content
	return parseResponse(raw)
}

// systemPrompt returns the system instruction for the LLM.
func systemPrompt() string {
	return `You are an expert software architect and developer educator.
Your task is to analyze a GitHub repository and return a STRICT JSON response.

Rules:
- ONLY output valid JSON. No markdown, no code blocks, no explanation outside JSON.
- Be concise and clear — this is for a developer-facing demo tool.
- For "mermaid" field: produce a valid Mermaid flowchart (graph TD) showing the system architecture.
- For "important_files": include 4-8 key files. Each must have:
  * what_it_does: one paragraph of what the file does
  * why_it_matters: why a developer should read it
  * example_usage: a real usage example (command or code snippet)
- For "run_instructions": numbered list of steps to run the project
- For "architecture.components": list major components with their path and responsibilities`
}

// buildPrompt assembles the full user prompt from repository context.
func buildPrompt(ctx *RepoContext) string {
	var sb strings.Builder

	sb.WriteString(fmt.Sprintf("Repository: %s\n\n", ctx.RepoURL))
	sb.WriteString(fmt.Sprintf("Project name: %s\n\n", ctx.ProjectName))

	sb.WriteString("=== DIRECTORY TREE ===\n")
	sb.WriteString(ctx.Tree)
	sb.WriteString("\n\n")

	sb.WriteString("=== KEY FILES ===\n")
	for path, content := range ctx.Files {
		sb.WriteString(fmt.Sprintf("\n--- %s ---\n", path))
		sb.WriteString(content)
		sb.WriteString("\n")
	}

	sb.WriteString("\n\n=== REQUIRED OUTPUT FORMAT ===\n")
	sb.WriteString(`Return ONLY this JSON structure (fill in all fields):
{
  "project_name": "",
  "summary": "",
  "purpose": "",
  "stack": [],
  "architecture": {
    "overview": "",
    "mermaid": "graph TD\n  A[...] --> B[...]",
    "components": [
      {
        "name": "",
        "description": "",
        "path": "",
        "responsibilities": []
      }
    ]
  },
  "important_files": [
    {
      "path": "",
      "reason": "",
      "what_it_does": "",
      "why_it_matters": "",
      "example_usage": ""
    }
  ],
  "run_instructions": [],
  "risks_or_unknowns": []
}`)

	return sb.String()
}

// parseResponse cleans and parses the raw LLM response into AnalyzeResponse.
func parseResponse(raw string) (*model.AnalyzeResponse, error) {
	// Strip markdown code fences if present.
	raw = strings.TrimSpace(raw)
	if strings.HasPrefix(raw, "```json") {
		raw = strings.TrimPrefix(raw, "```json")
		raw = strings.TrimSuffix(raw, "```")
		raw = strings.TrimSpace(raw)
	} else if strings.HasPrefix(raw, "```") {
		raw = strings.TrimPrefix(raw, "```")
		raw = strings.TrimSuffix(raw, "```")
		raw = strings.TrimSpace(raw)
	}

	var result model.AnalyzeResponse
	if err := json.Unmarshal([]byte(raw), &result); err != nil {
		return nil, fmt.Errorf("failed to parse LLM response as JSON: %w\nRaw: %s", err, raw)
	}
	return &result, nil
}
