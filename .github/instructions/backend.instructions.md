---
applyTo: "backend/**"
---

# Backend Instructions - AI Repo Explainer

These instructions apply when working in the `backend/` source of the AI Repo Explainer project.

The backend is responsible for receiving repository input, extracting important repository signals, interacting with the LLM, and returning a structured explanation.

The backend must prioritize simplicity, reuse, reliability, and fast demo execution.

---

# Stack

The backend uses the following technologies:

- Go
- Gin
- PostgreSQL

All generated code must be compatible with the Go version defined in `backend/go.mod`.

---

# Go Module and Import Rules

Before generating any Go code, always read `backend/go.mod`.

The module path declared in `go.mod` must be used for all internal imports.

Internal project packages must always use the module path defined in `go.mod`.

External imports may use `github.com/...` only when they are real third-party dependencies.

Internal packages must never be rewritten as GitHub imports unless the module path in `go.mod` explicitly uses GitHub.

If a build error occurs due to import paths:

1. reopen `backend/go.mod`
2. identify the module path
3. update all internal imports to match the module path
4. rebuild the project

Copilot must never guess a GitHub import path for internal project code.

---

# Backend Product Mission

The backend must implement the repository analysis pipeline.

Responsibilities:

1. receive repository input
2. obtain repository source safely
3. inspect repository structure
4. read prioritized signal files
5. build compact repository context
6. generate explanation via LLM
7. return structured JSON explanation

The backend should keep the pipeline simple and deterministic for the MVP.

---

# Backend Priorities

Backend implementation must prioritize:

- simple ingestion flow
- safe repository reading
- compact context extraction
- stable JSON responses
- small, testable modules
- reuse-first implementation
- terminal validated code

Avoid unnecessary infrastructure or complex processing pipelines.

---

# Required Discovery Before Coding

Before generating new code, inspect the backend repository structure.

Always check these locations when present:

- `backend/go.mod`
- `backend/cmd/`
- `backend/internal/`
- `backend/pkg/`
- `backend/configs/`
- `backend/migrations/`
- `backend/api/`
- `backend/docs/`
- `backend/Makefile`
- `backend/docker-compose.yml`
- `backend/.env.example`

Before writing code, determine:

1. whether an API route registration pattern already exists
2. whether handler, service, and repository layers are already used
3. whether a configuration loading mechanism exists
4. whether request validation utilities exist
5. whether an HTTP client or LLM client wrapper exists
6. whether job or background processing patterns exist
7. whether response envelopes and error handling conventions exist
8. what the exact Go module path is
9. how internal packages are imported in existing code

Never introduce a new structure that conflicts with existing patterns.

---

# Reuse-First Policy

Before creating new code, search for reusable components in the repository.

Always prefer reusing:

- existing handlers
- existing services
- existing repository utilities
- existing Git or filesystem helpers
- existing configuration loaders
- existing request and response DTOs
- existing logging utilities
- existing error wrappers
- existing test helpers

Reuse must always be preferred over new implementation.

New code should only be created when no reusable implementation exists.

---

# Open Source Preference

When the repository does not already provide a solution, mature open source libraries may be used.

However, new dependencies must follow these constraints:

- the problem must be clearly defined
- the repository must not already solve the problem
- the dependency must be stable and widely adopted
- the dependency must reduce custom code significantly
- the dependency must not introduce architectural conflicts

Do not introduce new libraries if an internal solution already exists.

Avoid introducing multiple competing libraries for the same purpose.

---

# Backend Workflow Guidance

The backend pipeline should follow this general flow:

1. receive repository input
2. validate the request
3. obtain repository source
4. build a limited repository tree summary
5. read prioritized signal files
6. construct compact repository context
7. call the LLM through the existing client wrapper
8. normalize the LLM response into structured JSON
9. return the response to the frontend

Keep the pipeline modular and easy to understand.

Avoid deep coupling between modules.

---

# Data Contract

The backend API should accept structured requests.

Preferred request structure:

```json
{
  "repo_url": "",
  "mode": "summary",
  "target_path": ""
}
```
