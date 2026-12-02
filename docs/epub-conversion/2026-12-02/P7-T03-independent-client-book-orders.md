# P7-T03 — Multi-book bulk project management

Date: 2026-12-02. Global task 93. Status: implementation_complete.

## Existing service → improvement

- `lib/epub/book-orders.ts`
- `app/api/conversion/epub/orders/route.ts`
- `components/publishing/conversion/epub/epub-book-orders.tsx`

Existing per-book projects/jobs/output versions → same-client orders with bounded versioned membership, aggregate partial success and administrator recovery for failed local jobs. Per-book transactions and deterministic recovery IDs protect completed books and retained outputs. No new upload/build engine or cross-client membership is created.

## Acceptance and operational boundaries

Order fixture verifies same-owner membership, idempotency/CAS, tenant/client rejection, audit rollback, preserved successful outputs, failed-only recovery and isolated per-book failure. Order API auth/origin/rate/body/private-response tests pass.

See [Phase 7 checkpoint](phase-07-checkpoint.md) for exact regression/build/audit evidence, additive schema, UI coverage and remaining live/converter checks.
