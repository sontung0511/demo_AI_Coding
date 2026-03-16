# AI Rules - Repository Wide

These rules are mandatory.

## Mandatory rules

1. Do not generate code immediately.
2. Inspect the repository first.
3. Prefer existing internal code before creating new files.
4. Prefer mature open source packages before writing custom implementations.
5. Only write custom code when reuse and open source options are not suitable.
6. Keep changes minimal and compilable.
7. Run terminal validation before finalizing.
8. Fix obvious lint, type, import, vet, test, and build issues before returning results.

## Decision order

Always follow this order:

1. reuse existing repo code
2. reuse existing repo dependencies
3. add mature open source dependency if justified
4. write custom code only as last resort

## Repo Explainer-specific rules

- prefer signal-file analysis over full-repo parsing for MVP
- keep output in stable structured JSON
- optimize for demo clarity, not maximum system complexity
- separate repository reading from LLM prompt building
- separate backend extraction logic from frontend presentation logic
- avoid heavy infrastructure unless clearly needed

## Validation rule

Meaningful executable changes are not complete until relevant terminal checks have been run.

## Dependency rules

Do not introduce new Go dependencies unless they are directly required
for the Repo Explainer functionality.

Allowed dependency categories:

- web framework
- validation
- git operations
- configuration
- logging
- testing

Static analysis or development tooling libraries should not be imported
into runtime backend code.
