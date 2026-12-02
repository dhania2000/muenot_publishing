# P7-T08 — Effort complexity quotation workflow

Date: 2026-12-02. Global task 98. Status: implementation_complete.

## Existing service → improvement

- `lib/epub/production-workflow.ts`
- `lib/epub/workflow-store.ts`

Existing preflight pages/OCR/STEM/figure/table/layout/rule evidence → transparent advisory complexity/work units. Units are not hours, price, capacity promises or measured turnaround. Human-entered quotation preserves currency, amount, assumptions and immutable change history; administrator approval is explicit, client acceptance/payment remain separate. Rework removes quote approval.

## Acceptance and operational boundaries

High-complexity/invalid numeric facts fixture and SQL-model quotation authorization tests pass. No invoice, charge, billing or contractual client acceptance is created.

See [Phase 7 checkpoint](phase-07-checkpoint.md) for exact regression/build/audit evidence, additive schema, UI coverage and remaining live/converter checks.
