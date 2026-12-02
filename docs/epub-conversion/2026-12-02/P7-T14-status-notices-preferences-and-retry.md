# P7-T14 — Status notifications and escalations

Date: 2026-12-02. Global task 104. Status: implementation_complete.

## Existing service → improvement

- `lib/epub/workflow-notifications.ts`
- `lib/epub/workflow-notices-ddl.ts`
- `lib/background-jobs.ts`

Existing queue/mail transport → deduplicated per-event/recipient status notices, portal read state, personal category preferences and reference-only epub.workflow_notice jobs. Email default disabled; configured delivery uses fixed non-manuscript template, active current project access, lease checkpoints and stable provider idempotency key. Recipient policy is checked at enqueue and again before send; revoked access/changed envelope/stale uncertain delivery stops automatic reuse.

## Acceptance and operational boundaries

Notice SQL-model and mocked-mail fixtures verify deduplication, source-free payload, preferences, internal-only client exclusion, no replay spam, stable remote key and revoked/inactive/lease/disabled failure. No real email was sent. Scheduled SLA scans and external delivery remain unavailable rather than simulated.

See [Phase 7 checkpoint](phase-07-checkpoint.md) for exact regression/build/audit evidence, additive schema, UI coverage and remaining live/converter checks.
