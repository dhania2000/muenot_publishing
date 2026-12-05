# P14-T04 — Semantic XHTML and DPUB-ARIA

Date: 2026-12-05. Original global task 199. Status: implementation_complete.

## Existing service → improvement

`semantic-render.ts`; `accessibility-output.ts` extend the existing EPUB approved-model editor, source adapters, private inputs route and output-bound QA. Library paths are under `lib/epub/`; editor fields under `components/publishing/conversion/epub/`; fixture paths under `test/publishing/`. No parallel dashboard, public artifact route, domain table, billing flow or delivery queue is added.

Generated EPUB 3 chapter content uses a main landmark; notes and backlinks use meaningful supported DPUB roles. Navigation keeps native nav landmarks, supported DPUB roles and explicit title names. Output-byte diagnostics check headings, IDs, language, link names and deprecated roles.

## Requirements, verification and remaining acceptance

P14-T04-R1/R2 refer to the two ordered required-work items in the unchanged original [roadmap](../roadmap.json). Relevant executed fixtures under `test/publishing/`: `epub-accessibility-language.test.ts`, `epub-imported-navigation.test.ts`, `epub-publication-review-store.test.ts`, `epub-ace-conformance.test.ts`. Exact combined regression, production build, real validator/font/Ace outcomes and ordinary browser observations are in the [combined checkpoint](phases-14-15-checkpoint.md) and [validation evidence](accessibility-language-validation-evidence.json).

EPUBCheck 5.4.0 has a documented nav ARIA-label schema defect. Explicit title names retain DPUB navigation roles without suppressing validator findings; real stable/candidate package and Ace checks are retained.

## Contracts and trust boundaries

Typed semantic edits reuse the current revision/model identity, original source baseline, scoped active user and audit reason. New optional source fields preserve prior saved models; source edits invalidate old approvals. Manual output observations use current project revision, exact private output SHA, independent staff, a real clean security verdict and expected latest-review ID. Append-only QA/event writes are transactional. Current staff authority remains a release gate. Tests using synthetic API/SQL roles are labelled synthetic and are not actual human sign-off.

Optional approved client guidelines and existing source, scientific, native-reader and security gates remain applicable. Unavailable tools never become a passing report. Original source/output evidence is retained. No live database edit, real security scan, customer-file proof, production deployment or delivery is asserted. Configuration, current standards and rollback limits are in the checkpoint.
