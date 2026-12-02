# P7-T15 — Workload turnaround and performance reporting

Date: 2026-12-02. Global task 105. Status: implementation_complete.

## Existing service → improvement

- `lib/epub/production-workflow.ts`
- `lib/epub/workflow-store.ts`
- `lib/epub/book-orders.ts`
- `components/publishing/conversion/epub/epub-production-workflow.tsx`

Existing tenant/project job records → recorded job volume/completion/failure, observed queue delay/oldest queued age, independent per-book order aggregate, measured contract business elapsed and explicit as-of time. Advisory effort/quotation is separately labelled. Project permission scope gates all reads; owner view limits internal data. Per-project job query is capped at 200 and order job/output windows are bounded; metrics describe those observed records, not unlimited historical totals.

## Acceptance and operational boundaries

Timestamp fixtures distinguish measured from estimated data, and order/store/UI/API fixtures verify scope and no inferred delivery. No fabricated production throughput/financial result or SLA promise is shown.

See [Phase 7 checkpoint](phase-07-checkpoint.md) for exact regression/build/audit evidence, additive schema, UI coverage and remaining live/converter checks.
