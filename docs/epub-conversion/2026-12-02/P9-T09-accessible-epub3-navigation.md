# P9-T09 — EPUB 3 XHTML navigation document

Date: 2026-12-02. Global task 129. Status: verification_partial.

## Existing service → improvement

`lib/epub/semantic-render.ts`

Existing semantic navigation → nested EPUB 3 XHTML TOC plus optional page-list/landmarks with escaped labels, valid targets and native heading/list/link semantics. TOC level gaps are errors, not silently flattened.

The existing source-review API `/api/conversion/epub/projects/[projectId]/inputs`, tenant/project access, private storage, append-only review model and shared queue are reused. See the [combined delivery checkpoint](phases-08-09-checkpoint.md) for exact contracts, data/storage boundaries, source/guideline gates, deployment instructions and executed results.

## Acceptance evidence

real EPUBCheck multi-chapter navigation; automated target integrity fixtures. Full regression: 1,876 passed, zero failed, eight opt-in skipped; the four new opt-in conformance checks were separately executed with real Java EPUBCheck and all four passed. Production webpack/TypeScript/static generation/standalone preparation passed. Controlled SQL/API models do not establish live MySQL or hosting readiness.

All navigation targets validate. Native screen-reader navigation in an EPUB reading system remains unverified.

No production source upload, malware verdict, live migration, delivery email, charge or deployment is claimed. Original source documents and all original 300 roadmap prompts remain unchanged.
