# P7-T13 — Project activity and audit history

Date: 2026-12-02. Global task 103. Status: implementation_complete.

## Existing service → improvement

- `lib/epub/workflow-ddl.ts`
- `lib/epub/workflow-store.ts`
- `lib/epub/workbench-store.ts`

Existing immutable project events → append-only workflow versions bound to project revision, version, actor/time, parent/state/action SHA and original evidence context. Nonce replay prevents duplicate action writes; CAS detects concurrent changes. Latest full state only is loaded while <=200 history action summaries are bounded. Role-scoped views omit internal questions/eligibility/draft prices; public event detail carries version/kind/state hashes rather than source excerpts.

## Acceptance and operational boundaries

SQL-model tests execute actual version/event writes, audit rollback, identical replay, stale concurrent requests, action/state/chain integrity and permission failures. No destructive event mutation or broad cross-tenant audit export is introduced.

See [Phase 7 checkpoint](phase-07-checkpoint.md) for exact regression/build/audit evidence, additive schema, UI coverage and remaining live/converter checks.
