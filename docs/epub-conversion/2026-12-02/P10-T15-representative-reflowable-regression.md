# P10-T15 — Reflowable end-to-end regression suite

Date: 2026-12-02. Global task 150. Status: verification_partial.

## Existing service → improvement

`test/publishing/fixtures/reflowable-books.ts`

Existing source/complex-book fixtures → owned fiction, nonfiction, textbook, figure-rich and accessible books, with full block/reference auditing, image-detail preservation and real EPUBCheck tests. Browser zoom/theme evidence complements package conformance.

The existing semantic source-review UI/API, append-only review versions, shared build queue, private source/output bytes and artifact-bound QA are reused. Typed edits retain tenant/project/active actor authority, expected revision/version/SHA, audit reason and source identity. Optional approved client rules remain mandatory when applicable. No duplicate route, task queue, file store or billing workflow is added.

## Evidence and acceptance

Five mandatory genre fixture tests and five real conformance cases pass; full native-reader matrix remains separate.

All five mandatory model/package samples pass; cross-reader zoom/accessibility deviations still need actual reader review.

Final full suite: **1,904 passed, zero failed, 19 opt-in skipped (201 passing files, six skipped; 207 total)**. The 15 package conformance cases were separately executed with real pinned Java EPUBCheck and **15/15 passed**; the earlier four unrelated opt-in skips remain. Production build and standalone package checks are recorded in the [combined thirty-task checkpoint](phases-10-11-checkpoint.md).

No customer upload, actual security verdict, live migration, email, charge or production deployment was performed. Source bytes, original 300 task IDs/prompts/order and source DOCX hash remain unchanged.
