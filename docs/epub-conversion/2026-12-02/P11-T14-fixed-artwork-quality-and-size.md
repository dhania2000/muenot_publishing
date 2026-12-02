# P11-T14 — Fixed layout compression and quality

Date: 2026-12-02. Global task 164. Status: verification_partial.

## Existing service → improvement

`lib/epub/layout-quality.ts`

Existing raster encoder → default lossless preservation, approved downsample floor, protected detailed diagrams and measured bytes/dimensions/hashes. Font files are not silently embedded or subset without a licensed verified adapter; system/reader fonts remain the supported text option.

The existing semantic source-review UI/API, append-only review versions, shared build queue, private source/output bytes and artifact-bound QA are reused. Typed edits retain tenant/project/active actor authority, expected revision/version/SHA, audit reason and source identity. Optional approved client rules remain mandatory when applicable. No duplicate route, task queue, file store or billing workflow is added.

## Evidence and acceptance

Real PNG/diagram lossless and scale-floor tests pass. Licensed embedded-font subsetting/provider capability remains absent.

Image optimization is implemented/tested. Licensed embedded-font subsetting is not installed; this is a capability partial, not a claimed font-subset implementation.

Final full suite: **1,904 passed, zero failed, 19 opt-in skipped (201 passing files, six skipped; 207 total)**. The 15 package conformance cases were separately executed with real pinned Java EPUBCheck and **15/15 passed**; the earlier four unrelated opt-in skips remain. Production build and standalone package checks are recorded in the [combined thirty-task checkpoint](phases-10-11-checkpoint.md).

No customer upload, actual security verdict, live migration, email, charge or production deployment was performed. Source bytes, original 300 task IDs/prompts/order and source DOCX hash remain unchanged.
