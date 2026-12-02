# P7-T07 — Milestones SLA and turnaround tracking

Date: 2026-12-02. Global task 97. Status: implementation_complete.

## Existing service → improvement

- `lib/epub/service-request.ts`
- `lib/epub/production-workflow.ts`
- `lib/epub/workflow-store.ts`

Existing advisory intake date/timezone → separately reviewed contract reference, UTC deadline, IANA full-civil-business-day calendar/holidays, pause reasons and actual elapsed time excluding merged holds. No office shifts or automatic deadline extension is invented. Administrator records contract terms; staff explicitly reviews deadline risk and records escalation events/notices. Requested dates remain nonbinding until these terms are recorded.

## Acceptance and operational boundaries

DST spring/fall actual 23/25-hour day fixtures, India timezone/date/holiday, overlapping hold and bounded-range/unconfigured SLA tests pass. Calendar measurement beyond 367 days is explicitly unavailable instead of breaking project access. No scheduled SLA scanner or live escalation delivery was deployed.

See [Phase 7 checkpoint](phase-07-checkpoint.md) for exact regression/build/audit evidence, additive schema, UI coverage and remaining live/converter checks.
