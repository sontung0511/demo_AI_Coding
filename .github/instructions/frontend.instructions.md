## applyTo: "frontend/\*\*"

# Frontend Instructions - AI Repo Explainer

Apply these instructions when working in `frontend/`.

## Stack

- Next.js
- TypeScript
- Tailwind CSS

## Frontend product mission

Build a simple, clean UI for AI Repo Explainer.

Core UI flow:

1. user enters repository URL
2. user submits analysis request
3. UI shows loading state
4. UI renders structured explanation
5. user can optionally request folder explanation or onboarding summary

## Frontend priorities

Prioritize:

- fast working demo
- clear form input
- readable result layout
- stable loading/error handling
- small number of components
- reuse-first implementation

## Required discovery before coding

Inspect these first when present:

- `frontend/package.json`
- `frontend/tsconfig.json`
- `frontend/next.config.*`
- `frontend/tailwind.config.*`
- `frontend/eslint.config.*`
- `frontend/.eslintrc*`
- `frontend/src/app`
- `frontend/src/pages`
- `frontend/src/components`
- `frontend/src/lib`
- `frontend/src/hooks`
- `frontend/src/services`
- `frontend/src/store`
- `frontend/src/types`

Before writing code, determine:

1. is there already a form pattern?
2. is there already an API client pattern?
3. is there already a card/layout/result pattern?
4. is there already a loading/error pattern?
5. is there already a button/input component to reuse?

## Reuse-first policy

Before creating anything new, search for:

- existing forms
- existing input/button/card components
- existing API service wrappers
- existing toast or status components
- existing typography/layout patterns

Prefer internal reuse first.

## Open source preference

If the repo does not already provide a solution, prefer mature open source packages for common UI problems.

Typical examples:

- forms: `react-hook-form`
- schema validation: `zod`
- icons: `lucide-react`
- class merging: `clsx`, `tailwind-merge`

Do not add a new package if:

- current dependencies already solve the problem
- the package is heavy for a small feature
- the repo already has an equivalent pattern

## UI structure guidance

Prefer a small set of clear components:

- `RepoInputForm`
- `AnalysisSummaryCard`
- `ArchitectureSection`
- `ImportantFilesSection`
- `RunInstructionsSection`
- `FolderExplainAction`
- `OnboardingSummaryAction`

Do not split into too many components too early.

## State rules

Always cover:

- idle state
- loading state
- success state
- error state
- empty result state if applicable

Avoid:

- over-complicated global state
- unnecessary client-side caching unless the app already uses it
- duplicate API wrappers

## Code generation rules

Generate code only after understanding:

- input contract to backend
- output JSON contract from backend
- page/component placement
- loading/error patterns
- server/client component boundary

Generated code must:

- compile under repo TypeScript settings
- avoid unnecessary `any`
- keep components focused
- preserve accessibility basics
- follow existing naming and import conventions

## Validation

Before finalizing, run existing project commands where available.

Preferred order:

```bash
cd frontend
npm install
npm run lint
npm run typecheck
npm test
npm run build
```
