# P7-T09 — Batch retry and failed task recovery

Date: 2026-12-02. Global task 99. Status: implementation_complete.

## Existing service → improvement

- `lib/background-jobs.ts`
- `lib/job-retry-policy.ts`
- `lib/epub/workflow-store.ts`
- `lib/epub/book-orders.ts`

Existing durable input/preflight/guideline jobs → audited bounded restart from their existing immutable requests. Only failed/dead-letter local work is eligible, cancellation and <=20 total-attempt policy remain. Existing lease/replay/exponential backoff and source/security checks rerun. Queued priority/failed recovery updates use affected-row checks to avoid reporting success after a concurrent claim. Remote email/delivery is excluded from book-retry mutation.

## Acceptance and operational boundaries

Existing lease/retry/side-effect integrity regressions plus book-level fault isolation and idempotent workflow replay fixtures pass. No completed book is reset; actual converter/delivery recovery awaits those downstream workers.

See [Phase 7 checkpoint](phase-07-checkpoint.md) for exact regression/build/audit evidence, additive schema, UI coverage and remaining live/converter checks.
