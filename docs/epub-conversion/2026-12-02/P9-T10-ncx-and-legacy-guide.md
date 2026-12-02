# P9-T10 — EPUB 2 NCX and legacy guide

Date: 2026-12-02. Global task 130. Status: verification_partial.

## Existing service → improvement

`lib/epub/semantic-render.ts`

Existing navigation projection → separate NCX namespace/navMap/playOrder/depth/docTitle/package identifier and mapped legacy guide, without EPUB 3 markup in legacy content. Optional page labels remain source-bound; popup/modern landmark semantics are not claimed on legacy readers.

The existing source-review API `/api/conversion/epub/projects/[projectId]/inputs`, tenant/project access, private storage, append-only review model and shared queue are reused. See the [combined delivery checkpoint](phases-08-09-checkpoint.md) for exact contracts, data/storage boundaries, source/guideline gates, deployment instructions and executed results.

## Acceptance evidence

real EPUBCheck 2.0.1 simple/complex navigation; semantic navigation fixture checks. Full regression: 1,876 passed, zero failed, eight opt-in skipped; the four new opt-in conformance checks were separately executed with real Java EPUBCheck and all four passed. Production webpack/TypeScript/static generation/standalone preparation passed. Controlled SQL/API models do not establish live MySQL or hosting readiness.

NCX/guide structure passes real EPUBCheck. EPUB 2 reader chapter/page navigation has not been executed.

No production source upload, malware verdict, live migration, delivery email, charge or deployment is claimed. Original source documents and all original 300 roadmap prompts remain unchanged.
