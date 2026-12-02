# P9-T06 — OPF package document generation

Date: 2026-12-02. Global task 126. Status: implementation_complete.

## Existing service → improvement

`lib/epub/package-builder.ts`

Existing project/model metadata → namespace-correct escaped OPF identifier/title/language/creator/publisher/description/rights, manifest and ordered itemrefs. Stable build modified time is derived from the frozen project timestamp; EPUB 2/3 declarations differ explicitly.

The existing source-review API `/api/conversion/epub/projects/[projectId]/inputs`, tenant/project access, private storage, append-only review model and shared queue are reused. See the [combined delivery checkpoint](phases-08-09-checkpoint.md) for exact contracts, data/storage boundaries, source/guideline gates, deployment instructions and executed results.

## Acceptance evidence

real simple/complex EPUBCheck schema checks; epub-semantic-book.test.ts deterministic output. Full regression: 1,876 passed, zero failed, eight opt-in skipped; the four new opt-in conformance checks were separately executed with real Java EPUBCheck and all four passed. Production webpack/TypeScript/static generation/standalone preparation passed. Controlled SQL/API models do not establish live MySQL or hosting readiness.

Bounded implementation acceptance is covered by the named fixtures. Browser accessibility-tree evidence is not a native screen-reader certification; target-reader/deployment checks remain separately recorded operational gates.

No production source upload, malware verdict, live migration, delivery email, charge or deployment is claimed. Original source documents and all original 300 roadmap prompts remain unchanged.
