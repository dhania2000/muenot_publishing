# P7-T10 — Client comments and clarification requests

Date: 2026-12-02. Global task 100. Status: implementation_complete.

## Existing service → improvement

- `lib/epub/workflow-store.ts`
- `components/publishing/conversion/epub/epub-production-workflow.tsx`

Existing project version/events/comments → bounded client/staff clarification threads bound to workflow version, required stages, author, question and closure decision/time. Opening a clarification invalidates only dependent stage proofs; closing the answer releases those dependencies for evidence-based work, never auto-passes them. Client cannot view staff-only questions or internal assignment declarations. Fixed status notifications contain no question/manuscript content.

## Acceptance and operational boundaries

Staff/client view tests and dependency/clarification fixture verify confidentiality and released versus blocked task state. Generic project feedback remains available independently; no unsolicited live communication was sent.

See [Phase 7 checkpoint](phase-07-checkpoint.md) for exact regression/build/audit evidence, additive schema, UI coverage and remaining live/converter checks.
