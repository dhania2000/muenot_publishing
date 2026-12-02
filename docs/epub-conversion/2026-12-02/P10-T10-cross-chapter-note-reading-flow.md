# P10-T10 — Footnotes endnotes and cross-reference rendering

Date: 2026-12-02. Global task 145. Status: verification_partial.

## Existing service → improvement

`lib/epub/semantic-render.ts`

Existing notes/targets → retained semantic note types and reference/backlink IDs across safe splitting. Current chapter ownership determines hrefs; the independent package scanner checks each fragment and file.

The existing semantic source-review UI/API, append-only review versions, shared build queue, private source/output bytes and artifact-bound QA are reused. Typed edits retain tenant/project/active actor authority, expected revision/version/SHA, audit reason and source identity. Optional approved client rules remain mandatory when applicable. No duplicate route, task queue, file store or billing workflow is added.

## Evidence and acceptance

Complex two-chapter EPUBCheck and block/reference audit; native reader click/back/spoken navigation remains pending.

Internal note/reference/backlink integrity passes; native-reader click/back and spoken navigation flows remain unverified.

Final full suite: **1,904 passed, zero failed, 19 opt-in skipped (201 passing files, six skipped; 207 total)**. The 15 package conformance cases were separately executed with real pinned Java EPUBCheck and **15/15 passed**; the earlier four unrelated opt-in skips remain. Production build and standalone package checks are recorded in the [combined thirty-task checkpoint](phases-10-11-checkpoint.md).

No customer upload, actual security verdict, live migration, email, charge or production deployment was performed. Source bytes, original 300 task IDs/prompts/order and source DOCX hash remain unchanged.
