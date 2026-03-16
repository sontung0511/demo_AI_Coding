# Pull Request Summary

## What does this PR change?

- Describe the business or technical change clearly.
- Link related issue/spec/ADR if available.

## Why is this change needed?

- What problem does it solve?
- Why is the current behavior insufficient?

## Scope of change

- [ ] API
- [ ] Prompt
- [ ] Retrieval / RAG
- [ ] Tool calling
- [ ] Memory
- [ ] Evaluation
- [ ] Infra / CI
- [ ] Security / Privacy

## Implementation notes

- Key design decisions
- Trade-offs considered
- Non-obvious logic

## Impact on prompts/models

- Does this change system prompts, routing prompts, guardrails, or model selection?
- Describe rollback strategy if answer quality drops.

## Impact on retrieval

- Does this change chunking, embedding, ranking, metadata filtering, or citation behavior?
- Expected impact on recall / precision

## Eval evidence

- What tests or evaluations were run?
- Include offline eval, golden set, or regression results if relevant.

## Latency / cost impact

- Expected latency change
- Expected token / infra cost impact

## Security / privacy impact

- Any PII risk?
- Any new external dependency or tool access?

## Testing checklist

- [ ] Unit tests
- [ ] Integration tests
- [ ] Regression tests
- [ ] Prompt/eval regression
- [ ] Manual QA completed

## Rollback plan

- How can this change be reverted safely?

## Reviewer focus areas

- Please review:
  - correctness
  - safety
  - retrieval quality
  - operational risk
