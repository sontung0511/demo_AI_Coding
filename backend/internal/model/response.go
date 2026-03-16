package model

// ArchitectureComponent describes one logical component in the architecture.
type ArchitectureComponent struct {
	Name            string `json:"name"`
	Description     string `json:"description"`
	Path            string `json:"path"`
	Responsibilities []string `json:"responsibilities"`
}

// Architecture holds the complete architecture analysis.
type Architecture struct {
	Overview   string                  `json:"overview"`
	Mermaid    string                  `json:"mermaid"`    // Mermaid diagram string
	Components []ArchitectureComponent `json:"components"`
}

// ImportantFile describes a key file in the repository.
type ImportantFile struct {
	Path         string `json:"path"`
	Reason       string `json:"reason"`
	WhatItDoes   string `json:"what_it_does"`
	WhyItMatters string `json:"why_it_matters"`
	ExampleUsage string `json:"example_usage"`
}

// AnalyzeResponse is the structured JSON returned to the frontend.
type AnalyzeResponse struct {
	ProjectName      string          `json:"project_name"`
	Summary          string          `json:"summary"`
	Purpose          string          `json:"purpose"`
	Stack            []string        `json:"stack"`
	Architecture     Architecture    `json:"architecture"`
	ImportantFiles   []ImportantFile `json:"important_files"`
	RunInstructions  []string        `json:"run_instructions"`
	RisksOrUnknowns  []string        `json:"risks_or_unknowns"`
}

// ErrorResponse is returned when something goes wrong.
type ErrorResponse struct {
	Error   string `json:"error"`
	Details string `json:"details,omitempty"`
}
