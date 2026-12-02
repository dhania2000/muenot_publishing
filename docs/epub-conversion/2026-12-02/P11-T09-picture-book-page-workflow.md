# P11-T09 — Children's picture book layouts

Date: 2026-12-02. Global task 159. Status: verification_partial.

## Existing service → improvement

`lib/epub/layout-contract.ts`

Existing fixed-page controls → picture-book workflow label, image/text frames, source-preserved story order and spread policy. Accessible alternatives and rights are mandatory for exported artwork. Narration playback/SMIL and device touch zones remain gated, not simulated by this layout engine.

The existing semantic source-review UI/API, append-only review versions, shared build queue, private source/output bytes and artifact-bound QA are reused. Typed edits retain tenant/project/active actor authority, expected revision/version/SHA, audit reason and source identity. Optional approved client rules remain mandatory when applicable. No duplicate route, task queue, file store or billing workflow is added.

## Evidence and acceptance

Shared geometry/asset/reading-order tests apply; touch/narration acceptance needs the actual later media capability and reader.

Fixed story layout is available; narration playback/touch-zone behavior requires the later real media capability and a target device. This is a capability and verification partial.

Final full suite: **1,904 passed, zero failed, 19 opt-in skipped (201 passing files, six skipped; 207 total)**. The 15 package conformance cases were separately executed with real pinned Java EPUBCheck and **15/15 passed**; the earlier four unrelated opt-in skips remain. Production build and standalone package checks are recorded in the [combined thirty-task checkpoint](phases-10-11-checkpoint.md).

No customer upload, actual security verdict, live migration, email, charge or production deployment was performed. Source bytes, original 300 task IDs/prompts/order and source DOCX hash remain unchanged.
