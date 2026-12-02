# P8-T06 — Complex table editor

Date: 2026-12-02. Global task 111. Status: implementation_complete.

## Existing service → improvement

`lib/epub/semantic-tables.ts`

Existing selected/source tables → editable rows/cells/spans/scope/header IDs/caption and long description. Occupancy-grid checks holes, overlap and out-of-range spans. XHTML table rowgroups and long descriptions are emitted in valid positions; narrow preview is available.

The existing source-review API `/api/conversion/epub/projects/[projectId]/inputs`, tenant/project access, private storage, append-only review model and shared queue are reused. See the [combined delivery checkpoint](phases-08-09-checkpoint.md) for exact contracts, data/storage boundaries, source/guideline gates, deployment instructions and executed results.

## Acceptance evidence

epub-semantic-complex.test.ts; multi-chapter real EPUBCheck fixtures. Full regression: 1,876 passed, zero failed, eight opt-in skipped; the four new opt-in conformance checks were separately executed with real Java EPUBCheck and all four passed. Production webpack/TypeScript/static generation/standalone preparation passed. Controlled SQL/API models do not establish live MySQL or hosting readiness.

Bounded implementation acceptance is covered by the named fixtures. Browser accessibility-tree evidence is not a native screen-reader certification; target-reader/deployment checks remain separately recorded operational gates.

No production source upload, malware verdict, live migration, delivery email, charge or deployment is claimed. Original source documents and all original 300 roadmap prompts remain unchanged.
