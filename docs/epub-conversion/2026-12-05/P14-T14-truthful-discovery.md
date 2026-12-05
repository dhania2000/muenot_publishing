# P14-T14 — Accessibility metadata and truthful claims

Date: 2026-12-05. Original global task 209. Status: implementation_complete.

## Existing service → improvement

`accessibility-output.ts`; `accessibility-book.ts`; `package-builder.ts` extend the existing EPUB approved-model editor, source adapters, private inputs route and output-bound QA. Library paths are under `lib/epub/`; editor fields under `components/publishing/conversion/epub/`; fixture paths under `test/publishing/`. No parallel dashboard, public artifact route, domain table, billing flow or delivery queue is added.

Actual output structure supplies discovery facts. Complex sufficient access modes/hazards need an exact current review, otherwise hazards remain unknown and sufficient-mode claims are omitted. Candidate summaries say provisional. Unsupported conformance claims are never emitted.

## Requirements, verification and remaining acceptance

P14-T14-R1/R2 refer to the two ordered required-work items in the unchanged original [roadmap](../roadmap.json). Relevant executed fixtures under `test/publishing/`: `epub-accessibility-language.test.ts`, `epub-imported-navigation.test.ts`, `epub-publication-review-store.test.ts`, `epub-ace-conformance.test.ts`. Exact combined regression, production build, real validator/font/Ace outcomes and ordinary browser observations are in the [combined checkpoint](phases-14-15-checkpoint.md) and [validation evidence](accessibility-language-validation-evidence.json).

A passing audit or editor-entered summary is not certification. Summary text cannot assert certified/compliant/conformant status.

## Contracts and trust boundaries

Typed semantic edits reuse the current revision/model identity, original source baseline, scoped active user and audit reason. New optional source fields preserve prior saved models; source edits invalidate old approvals. Manual output observations use current project revision, exact private output SHA, independent staff, a real clean security verdict and expected latest-review ID. Append-only QA/event writes are transactional. Current staff authority remains a release gate. Tests using synthetic API/SQL roles are labelled synthetic and are not actual human sign-off.

Optional approved client guidelines and existing source, scientific, native-reader and security gates remain applicable. Unavailable tools never become a passing report. Original source/output evidence is retained. No live database edit, real security scan, customer-file proof, production deployment or delivery is asserted. Configuration, current standards and rollback limits are in the checkpoint.
