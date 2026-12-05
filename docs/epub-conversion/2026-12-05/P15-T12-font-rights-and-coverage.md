# P15-T12 — Font licensing and glyph inspection

Date: 2026-12-05. Original global task 222. Status: implementation_complete.

## Existing service → improvement

`source-inspection.ts`; `publication-fonts.ts`; `scripts/epub-font-worker.py` extend the existing EPUB approved-model editor, source adapters, private inputs route and output-bound QA. Library paths are under `lib/epub/`; editor fields under `components/publishing/conversion/epub/`; fixture paths under `test/publishing/`. No parallel dashboard, public artifact route, domain table, billing flow or delivery queue is added.

Font uploads are private dependencies with unverified rights by default. Explicit source/grant/licence and reviewed asset rights are required. Actual OS/2 restrictions block prohibited embedding/subsetting; cmap gaps and weight/style substitutions block the selected bundle.

## Requirements, verification and remaining acceptance

P15-T12-R1/R2 refer to the two ordered required-work items in the unchanged original [roadmap](../roadmap.json). Relevant executed fixtures under `test/publishing/`: `epub-accessibility-language.test.ts`, `epub-language-conformance.test.ts`, `epub-publication-fonts.test.ts`, `epub-font-assets.test.ts`. Exact combined regression, production build, real validator/font/Ace outcomes and ordinary browser observations are in the [combined checkpoint](phases-14-15-checkpoint.md) and [validation evidence](accessibility-language-validation-evidence.json).

Retained grant text and actual coverage report support bounded inspection. Legal rights are recorded attestations; the system does not invent a licence or silently download a replacement font.

## Contracts and trust boundaries

Typed semantic edits reuse the current revision/model identity, original source baseline, scoped active user and audit reason. New optional source fields preserve prior saved models; source edits invalidate old approvals. Manual output observations use current project revision, exact private output SHA, independent staff, a real clean security verdict and expected latest-review ID. Append-only QA/event writes are transactional. Current staff authority remains a release gate. Tests using synthetic API/SQL roles are labelled synthetic and are not actual human sign-off.

Optional approved client guidelines and existing source, scientific, native-reader and security gates remain applicable. Unavailable tools never become a passing report. Original source/output evidence is retained. No live database edit, real security scan, customer-file proof, production deployment or delivery is asserted. Configuration, current standards and rollback limits are in the checkpoint.
