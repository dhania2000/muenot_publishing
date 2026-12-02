# P9-T02 — EPUB 3.0 to 3.3 package profiles

Date: 2026-12-02. Global task 122. Status: implementation_complete.

## Existing service → improvement

`lib/epub/package-builder.ts`

Existing version selector/capabilities → installed reflowable EPUB 3.3 builder. Historical 3.0/3.0.1/3.1/3.2 profiles are explicitly gated rather than mislabeled as tested. Version-specific nav, mathml property, notes and RTL declarations are generated only for supported output.

The existing source-review API `/api/conversion/epub/projects/[projectId]/inputs`, tenant/project access, private storage, append-only review model and shared queue are reused. See the [combined delivery checkpoint](phases-08-09-checkpoint.md) for exact contracts, data/storage boundaries, source/guideline gates, deployment instructions and executed results.

## Acceptance evidence

epub-semantic-book.test.ts profile gates; real simple/complex 3.3 EPUBCheck pass. Full regression: 1,876 passed, zero failed, eight opt-in skipped; the four new opt-in conformance checks were separately executed with real Java EPUBCheck and all four passed. Production webpack/TypeScript/static generation/standalone preparation passed. Controlled SQL/API models do not establish live MySQL or hosting readiness.

Bounded implementation acceptance is covered by the named fixtures. Browser accessibility-tree evidence is not a native screen-reader certification; target-reader/deployment checks remain separately recorded operational gates.

No production source upload, malware verdict, live migration, delivery email, charge or deployment is claimed. Original source documents and all original 300 roadmap prompts remain unchanged.
