package service

import (
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
)

// SignalFiles are the prioritized files to read for repository analysis.
var SignalFiles = []string{
	"README.md",
	"readme.md",
	"README.rst",
	"go.mod",
	"package.json",
	"requirements.txt",
	"pyproject.toml",
	"Cargo.toml",
	"pom.xml",
	"build.gradle",
	"Dockerfile",
	"docker-compose.yml",
	"docker-compose.yaml",
	"Makefile",
	".env.example",
	"main.go",
	"main.py",
	"index.js",
	"index.ts",
	"app.py",
	"server.go",
	"app.go",
}

// RepoContext holds all extracted content from a repository.
type RepoContext struct {
	RepoURL     string
	ProjectName string
	Tree        string
	Files       map[string]string // path -> content
}

// CloneAndExtract clones a GitHub repository to a temp dir and extracts signals.
func CloneAndExtract(repoURL string) (*RepoContext, error) {
	tmpDir, err := os.MkdirTemp("", "repo-explainer-*")
	if err != nil {
		return nil, fmt.Errorf("failed to create temp dir: %w", err)
	}

	// Clone with limited depth for speed.
	cmd := exec.Command("git", "clone", "--depth=1", repoURL, tmpDir)
	cmd.Stdout = os.Stdout
	cmd.Stderr = os.Stderr
	if err := cmd.Run(); err != nil {
		os.RemoveAll(tmpDir)
		return nil, fmt.Errorf("failed to clone repository: %w", err)
	}

	defer os.RemoveAll(tmpDir)

	ctx := &RepoContext{
		RepoURL:     repoURL,
		ProjectName: extractProjectName(repoURL),
		Files:       make(map[string]string),
	}

	// Build tree summary (depth 3).
	ctx.Tree = buildTree(tmpDir, 3)

	// Read signal files.
	for _, relPath := range SignalFiles {
		fullPath := filepath.Join(tmpDir, relPath)
		content, err := readFileTruncated(fullPath, 4000)
		if err == nil {
			ctx.Files[relPath] = content
		}
	}

	// Walk src/ or internal/ for deeper discovery if present.
	discoverSourceFiles(tmpDir, ctx, 3000)

	return ctx, nil
}

// extractProjectName parses the repo name from a GitHub URL.
func extractProjectName(repoURL string) string {
	parts := strings.Split(strings.TrimSuffix(repoURL, ".git"), "/")
	if len(parts) > 0 {
		return parts[len(parts)-1]
	}
	return "unknown"
}

// buildTree generates a text-based directory tree limited to maxDepth.
func buildTree(root string, maxDepth int) string {
	var sb strings.Builder
	_ = walkTree(root, root, 0, maxDepth, &sb)
	return sb.String()
}

func walkTree(root, current string, depth, maxDepth int, sb *strings.Builder) error {
	if depth > maxDepth {
		return nil
	}

	entries, err := os.ReadDir(current)
	if err != nil {
		return err
	}

	for _, entry := range entries {
		name := entry.Name()

		// Skip hidden and noisy directories.
		if strings.HasPrefix(name, ".") || name == "node_modules" || name == "vendor" ||
			name == "__pycache__" || name == ".git" || name == "dist" || name == "build" {
			continue
		}

		indent := strings.Repeat("  ", depth)
		if entry.IsDir() {
			sb.WriteString(fmt.Sprintf("%s%s/\n", indent, name))
			_ = walkTree(root, filepath.Join(current, name), depth+1, maxDepth, sb)
		} else {
			sb.WriteString(fmt.Sprintf("%s%s\n", indent, name))
		}
	}
	return nil
}

// readFileTruncated reads a file and truncates to maxBytes to keep prompts compact.
func readFileTruncated(path string, maxBytes int) (string, error) {
	data, err := os.ReadFile(path)
	if err != nil {
		return "", err
	}
	if len(data) > maxBytes {
		return string(data[:maxBytes]) + "\n... [truncated]", nil
	}
	return string(data), nil
}

// discoverSourceFiles walks common source directories and picks up a few key files.
func discoverSourceFiles(root string, ctx *RepoContext, maxBytes int) {
	sourceDirs := []string{"src", "internal", "pkg", "lib", "app", "api", "cmd", "server"}
	extensions := []string{".go", ".ts", ".tsx", ".js", ".jsx", ".py", ".rs", ".java"}

	count := 0
	for _, dir := range sourceDirs {
		dirPath := filepath.Join(root, dir)
		if _, err := os.Stat(dirPath); os.IsNotExist(err) {
			continue
		}

		_ = filepath.WalkDir(dirPath, func(path string, d os.DirEntry, err error) error {
			if err != nil || d.IsDir() || count >= 10 {
				return nil
			}

			ext := filepath.Ext(d.Name())
			for _, allowed := range extensions {
				if ext == allowed {
					relPath, _ := filepath.Rel(root, path)
					if _, exists := ctx.Files[relPath]; !exists {
						content, readErr := readFileTruncated(path, maxBytes)
						if readErr == nil {
							ctx.Files[relPath] = content
							count++
						}
					}
					break
				}
			}
			return nil
		})
	}
}
