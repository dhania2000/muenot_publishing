# P11-T12 — Mixed fixed and reflowable spine

Date: 2026-12-02. Global task 162. Status: verification_partial.

## Existing service → improvement

`lib/epub/package-builder.ts`

Existing semantic chapters → explicit mixed spine with reflowable and pre-paginated item overrides. Each fixed item has its own viewport/review; at least one item of each treatment is required. A separately named reflowable edition is the supported incompatible-reader strategy.

The existing semantic source-review UI/API, append-only review versions, shared build queue, private source/output bytes and artifact-bound QA are reused. Typed edits retain tenant/project/active actor authority, expected revision/version/SHA, audit reason and source identity. Optional approved client rules remain mandatory when applicable. No duplicate route, task queue, file store or billing workflow is added.

## Evidence and acceptance

Real mixed 3.3 conformance and full source/reference coverage pass; actual selected-reader transitions remain pending.

Mixed package structure validates; actual selected-reader transitions and declared fallback behavior have not been executed.

Final full suite: **1,904 passed, zero failed, 19 opt-in skipped (201 passing files, six skipped; 207 total)**. The 15 package conformance cases were separately executed with real pinned Java EPUBCheck and **15/15 passed**; the earlier four unrelated opt-in skips remain. Production build and standalone package checks are recorded in the [combined thirty-task checkpoint](phases-10-11-checkpoint.md).

No customer upload, actual security verdict, live migration, email, charge or production deployment was performed. Source bytes, original 300 task IDs/prompts/order and source DOCX hash remain unchanged.
