// Architecture types
export interface ArchitectureComponent {
  name: string;
  description: string;
  path: string;
  responsibilities: string[];
}

export interface Architecture {
  overview: string;
  mermaid: string;
  components: ArchitectureComponent[];
}

// Important file types
export interface ImportantFile {
  path: string;
  reason: string;
  what_it_does: string;
  why_it_matters: string;
  example_usage: string;
}

// Full analysis response shape matching backend
export interface AnalyzeResponse {
  project_name: string;
  summary: string;
  purpose: string;
  stack: string[];
  architecture: Architecture;
  important_files: ImportantFile[];
  run_instructions: string[];
  risks_or_unknowns: string[];
}

// Request shape
export interface AnalyzeRequest {
  repo_url: string;
  mode?: string;
  target_path?: string;
}

// UI state
export type AnalysisStatus = "idle" | "loading" | "success" | "error";
