# P10-T11 — Hyperlinks and bookmarks

Date: 2026-12-02. Global task 146. Status: implementation_complete.

## Existing service → improvement

`lib/epub/publication-audit.ts`

Existing URI sanitizer → internal file/fragment/duplicate-ID scanner and exact source-block projection counts in build lineage. External links are labeled not_network_checked; no server-side link-rot probe can fetch private/internal URLs.

The existing semantic source-review UI/API, append-only review versions, shared build queue, private source/output bytes and artifact-bound QA are reused. Typed edits retain tenant/project/active actor authority, expected revision/version/SHA, audit reason and source identity. Optional approved client rules remain mandatory when applicable. No duplicate route, task queue, file store or billing workflow is added.

## Evidence and acceptance

Malicious URI/path fixtures, all generated publication references and deterministic repackaging tests.

Bounded implementation acceptance is covered by the named fixtures and declared supported profile. Native reader/device, live database/hosting and accessibility certification remain separate operational gates; no universal compatibility is claimed.

Final full suite: **1,904 passed, zero failed, 19 opt-in skipped (201 passing files, six skipped; 207 total)**. The 15 package conformance cases were separately executed with real pinned Java EPUBCheck and **15/15 passed**; the earlier four unrelated opt-in skips remain. Production build and standalone package checks are recorded in the [combined thirty-task checkpoint](phases-10-11-checkpoint.md).

No customer upload, actual security verdict, live migration, email, charge or production deployment was performed. Source bytes, original 300 task IDs/prompts/order and source DOCX hash remain unchanged.
