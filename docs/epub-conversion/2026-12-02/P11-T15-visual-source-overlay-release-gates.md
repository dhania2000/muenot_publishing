# P11-T15 — Fixed and mixed visual fidelity regression

Date: 2026-12-02. Global task 165. Status: verification_partial.

## Existing service → improvement

`lib/epub/layout-quality.ts`

Existing actual source assets/private outputs/QA → bounded diagnostic page PNGs, same-project reference snapshot selection, output/reference hashes, dimension and changed-pixel comparison, negative mismatch rejection and required layout_visual/layout_reader QA. A diagnostic canvas comparison never certifies native-reader fidelity.

The existing semantic source-review UI/API, append-only review versions, shared build queue, private source/output bytes and artifact-bound QA are reused. Typed edits retain tenant/project/active actor authority, expected revision/version/SHA, audit reason and source identity. Optional approved client rules remain mandatory when applicable. No duplicate route, task queue, file store or billing workflow is added.

## Evidence and acceptance

Actual PNG same/shift/wrong-dimension fixtures, critical layout failures, unavailable reader/source evidence and artifact-specific approval gates. Native reader snapshots and high-impact human page acceptance remain unverified.

Diagnostic source overlays and fail-closed gates are implemented. Native-reader rendering/source overlays and high-impact human page acceptance remain pending.

Final full suite: **1,904 passed, zero failed, 19 opt-in skipped (201 passing files, six skipped; 207 total)**. The 15 package conformance cases were separately executed with real pinned Java EPUBCheck and **15/15 passed**; the earlier four unrelated opt-in skips remain. Production build and standalone package checks are recorded in the [combined thirty-task checkpoint](phases-10-11-checkpoint.md).

No customer upload, actual security verdict, live migration, email, charge or production deployment was performed. Source bytes, original 300 task IDs/prompts/order and source DOCX hash remain unchanged.
