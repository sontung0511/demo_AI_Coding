package model

// AnalyzeRequest is the incoming request payload from the frontend.
type AnalyzeRequest struct {
	RepoURL    string `json:"repo_url" binding:"required"`
	Mode       string `json:"mode"`       // "summary" | "deep"
	TargetPath string `json:"target_path"` // optional sub-path
}
