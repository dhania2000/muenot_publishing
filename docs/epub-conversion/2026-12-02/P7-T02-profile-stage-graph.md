# P7-T02 — Automatic conversion pipeline creation

Date: 2026-12-02. Global task 92. Status: verification_partial.

## Existing service → improvement

- `lib/epub/production-workflow.ts`
- `lib/epub/workflow-store.ts`

Existing preflight/input jobs and manual source review → unique source/profile/guideline-derived stage graph. OCR/STEM are checkpoints of existing source normalization, not duplicate workers. Required source/editorial/QA dependencies cannot be removed; unavailable build/validation/delivery capabilities are visible. Graph state and evidence checkpoints persist with current project revision.

## Acceptance and operational boundaries

Profile graphs, missing dependencies, cycles and premature manual gate tests pass. Actual automatic conversion-to-output execution remains unverified because the EPUB converter is not installed; this task stays verification_partial.

See [Phase 7 checkpoint](phase-07-checkpoint.md) for exact regression/build/audit evidence, additive schema, UI coverage and remaining live/converter checks.
