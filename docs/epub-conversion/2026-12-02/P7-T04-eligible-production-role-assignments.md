# P7-T04 — Operator editor reviewer assignment

Date: 2026-12-02. Global task 94. Status: implementation_complete.

## Existing service → improvement

- `lib/epub/workflow-access.ts`
- `lib/epub/workflow-store.ts`
- `components/publishing/conversion/epub/epub-production-workflow.tsx`

Existing staff directory/project worklist → operator/editor/independent-reviewer roles with explicit reviewed skills, availability and no-conflict attestation, own-role acceptance, transfer history and current-role access. This is human-attested eligibility; no unavailable automatic skills/capacity engine is inferred. Active same-tenant staff only; reviewer differs from operator/editor and actual output/editorial creator.

## Acceptance and operational boundaries

SQL-model tests reject client/inactive assignees, self-conflicting reviewer and unaccepted/mismatched task owners. Existing primary assignment remains supported; current additional role assignment access joins active eligible staff.

See [Phase 7 checkpoint](phase-07-checkpoint.md) for exact regression/build/audit evidence, additive schema, UI coverage and remaining live/converter checks.
