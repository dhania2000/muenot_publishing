# P11-T07 — Print-page coordinate reconstruction

Date: 2026-12-02. Global task 157. Status: verification_partial.

## Existing service → improvement

`lib/epub/input-layout.ts`

Existing native PDF and IDML adapters → actual PDF box reconstruction plus retained IDML frame transforms/geometric bounds in sourceFrameMap. Affine transforms support scale/rotation/translation; IDML threaded paragraph-to-page allocation stays explicitly requires_source_review.

The existing semantic source-review UI/API, append-only review versions, shared build queue, private source/output bytes and artifact-bound QA are reused. Typed edits retain tenant/project/active actor authority, expected revision/version/SHA, audit reason and source identity. Optional approved client rules remain mandatory when applicable. No duplicate route, task queue, file store or billing workflow is added.

## Evidence and acceptance

Actual PDF normalization/coordinate fixture, affine transform tests and source adapter regression. Licensed IDML print-renderer comparison is not available.

PDF measured reconstruction is tested. General IDML threaded story allocation, licensed source rendering and full overlay acceptance remain unresolved.

Final full suite: **1,904 passed, zero failed, 19 opt-in skipped (201 passing files, six skipped; 207 total)**. The 15 package conformance cases were separately executed with real pinned Java EPUBCheck and **15/15 passed**; the earlier four unrelated opt-in skips remain. Production build and standalone package checks are recorded in the [combined thirty-task checkpoint](phases-10-11-checkpoint.md).

No customer upload, actual security verdict, live migration, email, charge or production deployment was performed. Source bytes, original 300 task IDs/prompts/order and source DOCX hash remain unchanged.
