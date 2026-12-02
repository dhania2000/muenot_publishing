# P7-T01 — Project lifecycle state machine

Date: 2026-12-02. Global task 91. Status: implementation_complete.

## Existing service → improvement

- `lib/epub/production-workflow.ts`
- `lib/epub/workflow-store.ts`

Existing conversion project status/events → guarded production lifecycle with submitted/preflight/ready/processing/review/QA/revision/approved/delivered/failed/cancelled state and legacy-status mapping. Transitions require current source/security/guideline context, real job/output/independent approvals and matching delivery receipt. Completed/cancelled history is protected. Missing converter or delivery adapter cannot be attested away.

## Acceptance and operational boundaries

Lifecycle denial/end-state fixtures and actual SQL-model server-state tests cover invalid transitions, privileges, absent converter and immutable version replay.

See [Phase 7 checkpoint](phase-07-checkpoint.md) for exact regression/build/audit evidence, additive schema, UI coverage and remaining live/converter checks.
