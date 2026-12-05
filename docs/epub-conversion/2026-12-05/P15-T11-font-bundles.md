# P15-T11 — Font embedding subsetting and fallback

Date: 2026-12-05. Original global task 221. Status: verification_partial.

## Existing service → improvement

`publication-fonts.ts`; `scripts/epub-font-worker.py`; `language-render.ts` extend the existing EPUB approved-model editor, source adapters, private inputs route and output-bound QA. Library paths are under `lib/epub/`; editor fields under `components/publishing/conversion/epub/`; fixture paths under `test/publishing/`. No parallel dashboard, public artifact route, domain table, billing flow or delivery queue is added.

Private approved static TTF/OTF bundles use exact checksums, licence pages, real fontTools subsetting/reopening, layout closure, coverage and actual weight/style matching. Reader-default font choice remains available; subset sizes and hashes are retained.

## Requirements, verification and remaining acceptance

P15-T11-R1/R2 refer to the two ordered required-work items in the unchanged original [roadmap](../roadmap.json). Relevant executed fixtures under `test/publishing/`: `epub-accessibility-language.test.ts`, `epub-language-conformance.test.ts`, `epub-publication-fonts.test.ts`, `epub-font-assets.test.ts`. Exact combined regression, production build, real validator/font/Ace outcomes and ordinary browser observations are in the [combined checkpoint](phases-14-15-checkpoint.md) and [validation evidence](accessibility-language-validation-evidence.json).

The owned font contains synthetic boxes for mapping tests only. Real reading fonts/reference-reader tofu, shaping and style-substitution acceptance are absent.

## Contracts and trust boundaries

Typed semantic edits reuse the current revision/model identity, original source baseline, scoped active user and audit reason. New optional source fields preserve prior saved models; source edits invalidate old approvals. Manual output observations use current project revision, exact private output SHA, independent staff, a real clean security verdict and expected latest-review ID. Append-only QA/event writes are transactional. Current staff authority remains a release gate. Tests using synthetic API/SQL roles are labelled synthetic and are not actual human sign-off.

Optional approved client guidelines and existing source, scientific, native-reader and security gates remain applicable. Unavailable tools never become a passing report. Original source/output evidence is retained. No live database edit, real security scan, customer-file proof, production deployment or delivery is asserted. Configuration, current standards and rollback limits are in the checkpoint.
