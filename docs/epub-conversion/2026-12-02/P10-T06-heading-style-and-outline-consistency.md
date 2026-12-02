# P10-T06 — Multi-level headings styles

Date: 2026-12-02. Global task 141. Status: implementation_complete.

## Existing service → improvement

`lib/epub/publication-css.ts`

Existing semantic h1–h6 and derived TOC → bounded heading size ratio separate from structural levels. Automatically derived navigation follows actual heading edits/order; missing levels remain errors. Fixed-object margins reset so positioned headings do not shift from measured coordinates.

The existing semantic source-review UI/API, append-only review versions, shared build queue, private source/output bytes and artifact-bound QA are reused. Typed edits retain tenant/project/active actor authority, expected revision/version/SHA, audit reason and source identity. Optional approved client rules remain mandatory when applicable. No duplicate route, task queue, file store or billing workflow is added.

## Evidence and acceptance

Existing heading repair tests; browser fixed heading at x=40,y=40 and actual real package validation.

Bounded implementation acceptance is covered by the named fixtures and declared supported profile. Native reader/device, live database/hosting and accessibility certification remain separate operational gates; no universal compatibility is claimed.

Final full suite: **1,904 passed, zero failed, 19 opt-in skipped (201 passing files, six skipped; 207 total)**. The 15 package conformance cases were separately executed with real pinned Java EPUBCheck and **15/15 passed**; the earlier four unrelated opt-in skips remain. Production build and standalone package checks are recorded in the [combined thirty-task checkpoint](phases-10-11-checkpoint.md).

No customer upload, actual security verdict, live migration, email, charge or production deployment was performed. Source bytes, original 300 task IDs/prompts/order and source DOCX hash remain unchanged.
