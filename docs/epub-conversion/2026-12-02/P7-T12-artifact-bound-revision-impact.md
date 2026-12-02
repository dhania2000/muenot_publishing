# P7-T12 — Revision requests and change impact

Date: 2026-12-02. Global task 102. Status: verification_partial.

## Existing service → improvement

- `lib/epub/production-workflow.ts`
- `lib/epub/workflow-store.ts`

Existing output versions and request_changes decision history → revision request bound to exact current output ID/SHA, reason, selected changed stages and transitively affected stages. Prior artifacts/QA/approvals remain stored; new workflow version records rework and invalidates affected proofs/quotation approval. Status returns to held/revision only through authorized path. This creates a production revision branch, not a generated revised EPUB.

## Acceptance and operational boundaries

Dependency impact and original-output preservation fixtures pass. A real revised artifact and any actual billing change event require the later converter/billing capability and remain unverified; this task stays verification_partial.

See [Phase 7 checkpoint](phase-07-checkpoint.md) for exact regression/build/audit evidence, additive schema, UI coverage and remaining live/converter checks.
