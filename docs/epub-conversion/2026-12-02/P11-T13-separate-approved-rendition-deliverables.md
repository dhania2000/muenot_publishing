# P11-T13 — Multiple renditions and fallback profiles

Date: 2026-12-02. Global task 163. Status: implementation_complete.

## Existing service → improvement

`lib/epub/build-store.ts`

Existing build request/output lineage → independently approved primary and reflowable companion model versions, separate named private files and immutable source identity. Multiple-edition selection/acknowledgment is mandatory; no unsupported multi-rootfile selection file is invented.

The existing semantic source-review UI/API, append-only review versions, shared build queue, private source/output bytes and artifact-bound QA are reused. Typed edits retain tenant/project/active actor authority, expected revision/version/SHA, audit reason and source identity. Optional approved client rules remain mandatory when applicable. No duplicate route, task queue, file store or billing workflow is added.

## Evidence and acceptance

Actual worker/SQL model produces two outputs with different model versions/names while retaining the first file and its QA.

Bounded implementation acceptance is covered by the named fixtures and declared supported profile. Native reader/device, live database/hosting and accessibility certification remain separate operational gates; no universal compatibility is claimed.

Final full suite: **1,904 passed, zero failed, 19 opt-in skipped (201 passing files, six skipped; 207 total)**. The 15 package conformance cases were separately executed with real pinned Java EPUBCheck and **15/15 passed**; the earlier four unrelated opt-in skips remain. Production build and standalone package checks are recorded in the [combined thirty-task checkpoint](phases-10-11-checkpoint.md).

No customer upload, actual security verdict, live migration, email, charge or production deployment was performed. Source bytes, original 300 task IDs/prompts/order and source DOCX hash remain unchanged.
