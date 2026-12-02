# P11-T08 — Image-based versus positioned-text pages

Date: 2026-12-02. Global task 158. Status: implementation_complete.

## Existing service → improvement

`lib/epub/layout-engine.ts`

Existing source blocks → explicit image-only or positioned semantic-text page treatment. Image-only mode cannot silently conceal retained text. Contextual alternatives, detail descriptions and separately built reflowable companions preserve reviewable accessibility paths; selectable text keeps stable DOM IDs.

The existing semantic source-review UI/API, append-only review versions, shared build queue, private source/output bytes and artifact-bound QA are reused. Typed edits retain tenant/project/active actor authority, expected revision/version/SHA, audit reason and source identity. Optional approved client rules remain mandatory when applicable. No duplicate route, task queue, file store or billing workflow is added.

## Evidence and acceptance

Page coverage, image-only checks, exact source/comparison review and separate edition tests; native AT evidence is explicitly unavailable rather than passed.

Bounded implementation acceptance is covered by the named fixtures and declared supported profile. Native reader/device, live database/hosting and accessibility certification remain separate operational gates; no universal compatibility is claimed.

Final full suite: **1,904 passed, zero failed, 19 opt-in skipped (201 passing files, six skipped; 207 total)**. The 15 package conformance cases were separately executed with real pinned Java EPUBCheck and **15/15 passed**; the earlier four unrelated opt-in skips remain. Production build and standalone package checks are recorded in the [combined thirty-task checkpoint](phases-10-11-checkpoint.md).

No customer upload, actual security verdict, live migration, email, charge or production deployment was performed. Source bytes, original 300 task IDs/prompts/order and source DOCX hash remain unchanged.
