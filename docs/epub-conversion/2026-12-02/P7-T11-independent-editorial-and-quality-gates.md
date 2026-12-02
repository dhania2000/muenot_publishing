# P7-T11 — Editorial and QA approval workflow

Date: 2026-12-02. Global task 101. Status: implementation_complete.

## Existing service → improvement

- `lib/epub/workflow-store.ts`
- `lib/epub/workbench-store.ts`

Existing current-output decisions, EPUBCheck/Ace reports and guideline assessments → separate editorial and independent quality tasks. Output SHA/current revision/security and mandatory supplied rule results are rechecked. Quality reviewer cannot be the output creator or editorial reviewer; accepted role/task scope is enforced. Owner acceptance uses existing actual artifact acceptance, not a new checkbox. Source/guideline/output/QA evidence changes invalidate saved manual proofs.

## Acceptance and operational boundaries

Negative lifecycle/domain tests deny fabricated output reviews and source-gate bypass. Existing output/version/hash/independent-review regression remains intact. No passing EPUBCheck/Ace/reader result or live output is fabricated.

See [Phase 7 checkpoint](phase-07-checkpoint.md) for exact regression/build/audit evidence, additive schema, UI coverage and remaining live/converter checks.
