# P7-T05 — Task ownership and dependency handling

Date: 2026-12-02. Global task 95. Status: implementation_complete.

## Existing service → improvement

- `lib/epub/production-workflow.ts`
- `lib/epub/workflow-action.ts`
- `lib/epub/workflow-store.ts`

Existing Operations worklist → source-scoped tasks with accepted matching-role owner, due time, explicit blockers and editable additional predecessors. Mandatory predecessors are retained. Dependency DAG validation prevents cycles/foreign references; blocked clarifications affect only their stages and descendants. Rework invalidates dependent proofs while immutable prior versions remain available.

## Acceptance and operational boundaries

Cycle/foreign predecessor/complete-before-predecessor tests and mandatory dependency/owner domain tests pass. Saved task dispositions are computed from actual current proof rather than a manual completed checkbox.

See [Phase 7 checkpoint](phase-07-checkpoint.md) for exact regression/build/audit evidence, additive schema, UI coverage and remaining live/converter checks.
