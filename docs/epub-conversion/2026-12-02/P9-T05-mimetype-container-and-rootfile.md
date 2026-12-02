# P9-T05 — mimetype and container.xml generation

Date: 2026-12-02. Global task 125. Status: verification_partial.

## Existing service → improvement

`lib/epub/package-builder.ts`

Existing package inspection → exact application/epub+zip first uncompressed entry and namespace-correct META-INF/container.xml with the actual EPUB/package.opf rootfile. One rendition is supported; multiple rootfiles are gated pending an actual rendition design.

The existing source-review API `/api/conversion/epub/projects/[projectId]/inputs`, tenant/project access, private storage, append-only review model and shared queue are reused. See the [combined delivery checkpoint](phases-08-09-checkpoint.md) for exact contracts, data/storage boundaries, source/guideline gates, deployment instructions and executed results.

## Acceptance evidence

epub-semantic-book.test.ts archive assertions; real EPUBCheck package opening. Full regression: 1,876 passed, zero failed, eight opt-in skipped; the four new opt-in conformance checks were separately executed with real Java EPUBCheck and all four passed. Production webpack/TypeScript/static generation/standalone preparation passed. Controlled SQL/API models do not establish live MySQL or hosting readiness.

Validator package opening and exact archive/rootfile checks pass. Reference-reader opening remains unverified.

No production source upload, malware verdict, live migration, delivery email, charge or deployment is claimed. Original source documents and all original 300 roadmap prompts remain unchanged.
