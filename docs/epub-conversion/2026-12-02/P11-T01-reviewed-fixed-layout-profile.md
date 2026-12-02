# P11-T01 — Fixed Layout EPUB profile definitions

Date: 2026-12-02. Global task 151. Status: implementation_complete.

## Existing service → improvement

`lib/epub/layout-contract.ts`

Existing approved semantic model/builder → bounded fixed-page dimensions, treatment, orientation/spread, source relationship and exact comparison review. EPUB 3.3 pre-paginated metadata and XHTML viewport declarations are emitted; source text remains semantic.

The existing semantic source-review UI/API, append-only review versions, shared build queue, private source/output bytes and artifact-bound QA are reused. Typed edits retain tenant/project/active actor authority, expected revision/version/SHA, audit reason and source identity. Optional approved client rules remain mandatory when applicable. No duplicate route, task queue, file store or billing workflow is added.

## Evidence and acceptance

Real 3.3 fixed package validation, measured source geometry and explicit reader/accessibility limitations.

Bounded implementation acceptance is covered by the named fixtures and declared supported profile. Native reader/device, live database/hosting and accessibility certification remain separate operational gates; no universal compatibility is claimed.

Final full suite: **1,904 passed, zero failed, 19 opt-in skipped (201 passing files, six skipped; 207 total)**. The 15 package conformance cases were separately executed with real pinned Java EPUBCheck and **15/15 passed**; the earlier four unrelated opt-in skips remain. Production build and standalone package checks are recorded in the [combined thirty-task checkpoint](phases-10-11-checkpoint.md).

No customer upload, actual security verdict, live migration, email, charge or production deployment was performed. Source bytes, original 300 task IDs/prompts/order and source DOCX hash remain unchanged.
