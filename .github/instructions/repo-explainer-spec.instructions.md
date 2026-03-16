# AI Repo Explainer - Spec Kit

Use this file as the project-level product and architecture spec.

## Product summary

AI Repo Explainer is a developer tool that explains a code repository in a fast, structured, demo-friendly way.

Input:

- repository URL, local repository path, uploaded archive, or source snapshot

Output:

- project purpose
- architecture overview
- important folders/files
- setup/run instructions
- optional folder explanation
- optional onboarding summary for new developers

## Demo objective

The demo should feel like:

1. user enters a repo URL
2. system reads core files and repository structure
3. system identifies tech stack and key modules
4. LLM returns a structured explanation
5. UI presents the result clearly within a few seconds

## Primary use cases

### Use case 1: quick repo understanding

User wants a high-level explanation of an unfamiliar repository.

### Use case 2: developer onboarding

User wants a short summary for a new team member.

### Use case 3: folder explanation

User wants to understand one module or folder in detail.

### Use case 4: architecture summary

User wants to know how the system is organized and what the main runtime paths are.

## Non-goals for MVP

- full code indexing across massive repositories
- advanced semantic search across every file
- perfect architectural inference for all repos
- complex multi-repo graphs
- production-grade repo ingestion pipeline
- long-running background jobs unless clearly needed

## Recommended MVP scope

### Backend MVP

- accept repo URL or local repo source reference
- clone or read repository safely
- build tree summary with limited depth
- read prioritized signal files
- extract compact context
- call LLM with structured prompt
- return normalized JSON response

### Frontend MVP

- input form for repo URL
- loading state
- explanation result view
- sections:
  - purpose
  - stack
  - architecture
  - key folders/files
  - how to run
- optional button: explain folder
- optional button: onboarding summary

## Required response shape

Backend should prefer a stable JSON response such as:

```json
{
  "project_name": "",
  "summary": "",
  "purpose": "",
  "stack": [],
  "architecture": [],
  "important_files": [
    {
      "path": "",
      "reason": ""
    }
  ],
  "run_instructions": [],
  "risks_or_unknowns": [],
  "folder_explanation": null,
  "onboarding_summary": null
}
```
