# P8-T10 — TOC page list and landmarks editor

Date: 2026-12-02. Global task 115. Status: implementation_complete.

## Existing service → improvement

`lib/epub/semantic-render.ts`

Existing source outline/page locators → editable hierarchical EPUB 3 nav, page-list and landmarks plus EPUB 2 NCX/guide. Explicit targets include chapter IDs; missing targets and heading hierarchy errors prevent assembly.

The existing source-review API `/api/conversion/epub/projects/[projectId]/inputs`, tenant/project access, private storage, append-only review model and shared queue are reused. See the [combined delivery checkpoint](phases-08-09-checkpoint.md) for exact contracts, data/storage boundaries, source/guideline gates, deployment instructions and executed results.

## Acceptance evidence

epub-semantic-complex.test.ts; multi-chapter EPUBCheck fixtures. Full regression: 1,876 passed, zero failed, eight opt-in skipped; the four new opt-in conformance checks were separately executed with real Java EPUBCheck and all four passed. Production webpack/TypeScript/static generation/standalone preparation passed. Controlled SQL/API models do not establish live MySQL or hosting readiness.

Bounded implementation acceptance is covered by the named fixtures. Browser accessibility-tree evidence is not a native screen-reader certification; target-reader/deployment checks remain separately recorded operational gates.

No production source upload, malware verdict, live migration, delivery email, charge or deployment is claimed. Original source documents and all original 300 roadmap prompts remain unchanged.
