# P9-T14 — Identifiers filenames paths and references

Date: 2026-12-02. Global task 134. Status: implementation_complete.

## Existing service → improvement

`lib/epub/package-builder.ts`

Existing source-qualified semantic IDs and package path guard → stable hash-derived resource names, normalized relative XHTML/resource targets, canonical ordering and case-collision checks. Metadata and source labels are XML-escaped; names never become unchecked archive paths.

The existing source-review API `/api/conversion/epub/projects/[projectId]/inputs`, tenant/project access, private storage, append-only review model and shared queue are reused. See the [combined delivery checkpoint](phases-08-09-checkpoint.md) for exact contracts, data/storage boundaries, source/guideline gates, deployment instructions and executed results.

## Acceptance evidence

epub-semantic-book.test.ts identical package bytes/traversal/case collisions/stable split references; real EPUBCheck. Full regression: 1,876 passed, zero failed, eight opt-in skipped; the four new opt-in conformance checks were separately executed with real Java EPUBCheck and all four passed. Production webpack/TypeScript/static generation/standalone preparation passed. Controlled SQL/API models do not establish live MySQL or hosting readiness.

Bounded implementation acceptance is covered by the named fixtures. Browser accessibility-tree evidence is not a native screen-reader certification; target-reader/deployment checks remain separately recorded operational gates.

No production source upload, malware verdict, live migration, delivery email, charge or deployment is claimed. Original source documents and all original 300 roadmap prompts remain unchanged.
