# P14-T12 — Contrast resizing and noncolor cues

Date: 2026-12-05. Original global task 207. Status: verification_partial.

## Existing service → improvement

`semantic-render.ts`; `language-render.ts`; `epub-semantic-editor.tsx` extend the existing EPUB approved-model editor, source adapters, private inputs route and output-bound QA. Library paths are under `lib/epub/`; editor fields under `components/publishing/conversion/epub/`; fixture paths under `test/publishing/`. No parallel dashboard, public artifact route, domain table, billing flow or delivery queue is added.

Controlled styling retains reader themes, forced-colors cues, visible focus, text overrides and conservative reflow. The actual editor preview was checked at narrow width and 400% text. Fixed-layout alternatives and visual checklist gates remain in place.

## Requirements, verification and remaining acceptance

P14-T12-R1/R2 refer to the two ordered required-work items in the unchanged original [roadmap](../roadmap.json). Relevant executed fixtures under `test/publishing/`: `epub-accessibility-language.test.ts`, `epub-imported-navigation.test.ts`, `epub-publication-review-store.test.ts`, `epub-ace-conformance.test.ts`. Exact combined regression, production build, real validator/font/Ace outcomes and ordinary browser observations are in the [combined checkpoint](phases-14-15-checkpoint.md) and [validation evidence](accessibility-language-validation-evidence.json).

No comprehensive real-publication color/noncolor audit, native reader theme matrix or fixed-layout essential-information visual acceptance was performed.

## Contracts and trust boundaries

Typed semantic edits reuse the current revision/model identity, original source baseline, scoped active user and audit reason. New optional source fields preserve prior saved models; source edits invalidate old approvals. Manual output observations use current project revision, exact private output SHA, independent staff, a real clean security verdict and expected latest-review ID. Append-only QA/event writes are transactional. Current staff authority remains a release gate. Tests using synthetic API/SQL roles are labelled synthetic and are not actual human sign-off.

Optional approved client guidelines and existing source, scientific, native-reader and security gates remain applicable. Unavailable tools never become a passing report. Original source/output evidence is retained. No live database edit, real security scan, customer-file proof, production deployment or delivery is asserted. Configuration, current standards and rollback limits are in the checkpoint.
