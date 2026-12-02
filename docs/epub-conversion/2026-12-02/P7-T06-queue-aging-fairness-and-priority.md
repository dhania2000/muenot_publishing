# P7-T06 — Queue and priority management

Date: 2026-12-02. Global task 96. Status: implementation_complete.

## Existing service → improvement

- `lib/background-jobs.ts`
- `lib/epub/queue-policy.ts`
- `lib/epub/workflow-store.ts`

Existing shared lease queue, tenant quotas/concurrency/fairness/backoff → EPUB priority aging (one priority per five minutes, cap nine), audited administrator queued priority changes and shared single-heavy-job cap covering source/guideline extraction alongside existing heavy OCR/analysis jobs. Short global claim lock and existing tenant fair tie-break remain. No second scheduler is introduced.

## Acceptance and operational boundaries

Sustained-arrival pure scheduling fixture verifies old priority-zero work reaches service under continuing high-priority arrivals and fair tenant tie ordering. Existing shared claim/quota/lease tests run in regression. This is deterministic scheduling simulation and mocked SQL claim coverage, not a production/MySQL throughput load benchmark.

See [Phase 7 checkpoint](phase-07-checkpoint.md) for exact regression/build/audit evidence, additive schema, UI coverage and remaining live/converter checks.
