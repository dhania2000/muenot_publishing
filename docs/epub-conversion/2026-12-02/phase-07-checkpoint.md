# Phase 7 — production workflow checkpoint

Date: 2026-12-02. Global tasks 91–105. Thirteen bounded implementations complete; pipeline/revised-output verification remains partial until the real downstream converter exists.

| Task | Evidence | Checkpoint |
| --- | --- | --- |
| P7-T01 | [lifecycle-and-evidence](P7-T01-lifecycle-and-evidence.md) | Bounded implementation complete |
| P7-T02 | [profile-stage-graph](P7-T02-profile-stage-graph.md) | Verification partial |
| P7-T03 | [independent-client-book-orders](P7-T03-independent-client-book-orders.md) | Bounded implementation complete |
| P7-T04 | [eligible-production-role-assignments](P7-T04-eligible-production-role-assignments.md) | Bounded implementation complete |
| P7-T05 | [task-owners-and-dependencies](P7-T05-task-owners-and-dependencies.md) | Bounded implementation complete |
| P7-T06 | [queue-aging-fairness-and-priority](P7-T06-queue-aging-fairness-and-priority.md) | Bounded implementation complete |
| P7-T07 | [contract-calendar-holds-and-escalation](P7-T07-contract-calendar-holds-and-escalation.md) | Bounded implementation complete |
| P7-T08 | [advisory-effort-and-quotations](P7-T08-advisory-effort-and-quotations.md) | Bounded implementation complete |
| P7-T09 | [bounded-failed-step-recovery](P7-T09-bounded-failed-step-recovery.md) | Bounded implementation complete |
| P7-T10 | [version-scoped-clarifications](P7-T10-version-scoped-clarifications.md) | Bounded implementation complete |
| P7-T11 | [independent-editorial-and-quality-gates](P7-T11-independent-editorial-and-quality-gates.md) | Bounded implementation complete |
| P7-T12 | [artifact-bound-revision-impact](P7-T12-artifact-bound-revision-impact.md) | Verification partial |
| P7-T13 | [scoped-production-audit](P7-T13-scoped-production-audit.md) | Bounded implementation complete |
| P7-T14 | [status-notices-preferences-and-retry](P7-T14-status-notices-preferences-and-retry.md) | Bounded implementation complete |
| P7-T15 | [measured-workload-and-turnaround](P7-T15-measured-workload-and-turnaround.md) | Bounded implementation complete |

## Integration and data contracts

The existing project Operations view, project API, staff directory, project assignments/events/feedback, current output decisions, preflight/source jobs, shared lease queue and mail transport are extended. New additive domain tables are `conversion_workflow_versions`, `conversion_order_versions` and `conversion_workflow_notices`, mirrored in `database/migrations/2026-12-02-epub-phase07-workflow.sql`. No live migration was applied. The same source/input worker remains authoritative; graph OCR/STEM stages are source checkpoint reviews, not duplicate jobs. Build/validator/delivery stages remain unavailable when those actual capabilities are absent.

The existing project GET accepts `view=workflow`; POST accepts strictly parsed `action=workflow` with exact current project revision, workflow version/state SHA, evidence SHA, nonce and typed command. Every state mutation verifies active actor/owner, tenant/project authority, source manifest/security, current guideline context and relevant artifact evidence. Mandatory DAG edges cannot be removed; current evidence changes invalidate manual approvals. Additional workflow role assignments grant access only through current revision/latest state and active staff identity. Existing primary operator assignment remains supported. An accepted matching-role owner is required for task gates; independent quality cannot be output/editorial self-approval. Server-side guards keep unsupported lifecycle transitions from producing falsely ready/delivered projects.

Workflow records are append-only, <=200 versions per project revision and <=512 KiB/state, with contiguous parent hash chain, state/action hashes and actor/time. Latest state is loaded separately from bounded historical action metadata. Personal notification categories are scoped to the current actor; client views suppress staff-only questions, capacity/conflict details and unapproved quotation. New critical writes, notifications and project events share the existing transaction. No source bytes, recipient address or user-entered clarification appears in a background job payload.

The separate `/api/conversion/epub/orders` domain route groups existing authorized books under one client owner. Versioned order membership is bounded to 30 books and 100 client orders; listing shows the latest ten orders with bounded per-order job/output evidence. Orders do not create new uploads or merge book state. Recovery uses deterministic per-book request references, individual transactions and failed-only local job eligibility; a failed book cannot discard another book's output. Book-level source security and current request context still gate actual retry execution. Remote email/delivery is deliberately outside local book restart. No duplicate converter, queue, source store, generic worklist or billing system was added.

## Service clocks, estimates and notifications

Contract terms are explicitly recorded separately from advisory intake dates. Calendar computation uses full local civil business days, real IANA DST elapsed hours, holidays and merged hold intervals; it does not invent unconfigured office shifts or automatically extend a contract deadline. Staff deadline-risk review records measured breach/escalation events and notices. A scheduled SLA scanner is not deployed. Calendar measurement is capped at 367 days, with an explicit unavailable window rather than a fabricated number. Advisory complexity uses observed preflight facts and labelled relative units; human quotations retain assumptions and internal approval, with no payment/client acceptance inferred.

EPUB queue priority ages every five minutes to a cap of nine, then reuses existing tenant fairness ties and claim lock. Tenant quotas and the shared single-heavy-job cap bound source/guideline normalization alongside local OCR/analysis work. Admin priority/recovery actions are audited and reject races with current job claim/status. Existing retry/backoff/lease and immutable handler receipts continue to provide local restart safety.

Status notices use per-event/recipient deduplication, personal preferences, portal read state and the existing mail transport. Email requires `EPUB_WORKFLOW_EMAIL_ENABLED=true` plus existing sender/provider configuration. Defaults are disabled. The local queue payload is only `{noticeId}`; actual recipient/project authority and preferences are checked again before sending. A fixed status template contains project/version identifiers and sign-in instruction, with no manuscript, guideline excerpts, question, signed URL or access token. Frozen message/envelope and stable remote idempotency key protect retry; changed/expired uncertain packets require review. No email was actually sent during verification.

## Executed checks

- Final dependency-patched full regression: **1,848 passed, 0 failed, 4 opt-in skipped; 191 passing files and 4 skipped files (195 total)**. This includes the pinned Next.js/XML parser security updates.
- Pure lifecycle/DAG/calendar/quotation/report fixtures cover authorization, unsupported stages, source/output/receipt requirements, mandatory dependencies/cycles, DST 23/25-hour days, holidays, merged holds, source order impact and failed-book isolation.
- SQL-model tests execute actual workflow/version/CAS/nonce/event code and same-client order functions: original output retention, active actor/owner/assignment eligibility, no conflicting independent reviewer, stale source/plan rejection, tampered model detection, audit rollback and failed-only per-book recovery. These are controlled SQL models, not live MySQL load tests.
- Queue sustained-arrival simulation exercises aging/starvation prevention and equivalent-tenant rotation. Existing mocked shared claim/concurrency/quota/lease regression runs. No production database throughput benchmark is claimed.
- Status-notice tests use the actual queue/handler with mocked mail transport, covering deduplication/preferences/lease/access/idempotency and no private job payload. Order route tests cover auth/origin/rate/body/private response. Actual React server-render tests cover escaped untrusted clarification text, role-limited controls, accurate unavailable capability and cached-data suppression after access failure.
- Native screen-reader/keyboard/mobile, browser DOM interactions, live migration, real provider mail/delivery, generated EPUB and actual amended billing were not tested. The previous browser preview popup prevented interactive verification, so no new visual/native-AT evidence is claimed.

## Dependency patch and production package

The first webpack/TypeScript/static-generation run reached trace collection but Next.js's security check stopped on installed 16.4.3. The npm audit also identified `fast-xml-parser` <=5.12.0 validator availability issues. Supported same-major fixes are pinned to **Next.js 16.4.6** and **fast-xml-parser 5.12.1**, following the maintainer's [Next.js security release](https://nextjs.org/blog/november-2026-security-release) and [XML validator advisory](https://github.com/NaturalIntelligence/fast-xml-parser/security/advisories/GHSA-7cfw-w2rf-f3jc). No security warning bypass or arbitrary upgrade-agent instruction is used as a substitute for patching. The patched production dependency audit reports zero vulnerabilities. Final webpack/TypeScript/static generation/standalone preparation and standalone XSD pass/fail smoke are checked before push.

## Remaining acceptance

P7-T02 has a durable unique graph, checkpoints, failure paths and actual local job evidence, but cannot demonstrate a full automatic conversion execution without the later EPUB build worker. P7-T12 preserves original artifact/QA evidence and a new revision-impact workflow version, but cannot generate a revised output or invent financial integration. Both remain verification_partial. Existing P2-T15 native AT/UI-state verification and P4-T15 actual no-guideline conversion also remain partial.

Roadmap: **101 complete (15 specification, 86 implementation), 4 verification partial, 195 pending**. Original 300 IDs/titles/prompts/order and source document hash remain unchanged. Continue into Phase 8, with later actual conversion phases still required to close real-output acceptance.
