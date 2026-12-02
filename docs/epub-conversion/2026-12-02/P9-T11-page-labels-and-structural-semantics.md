# P9-T11 — Landmarks page lists structural semantics

Date: 2026-12-02. Global task 131. Status: implementation_complete.

## Existing service → improvement

`lib/epub/semantic-render.ts`

Existing source page references → meaningful pagebreak labels, print-page navigation, explicit chapter front/body/back matter and validated landmark vocabulary. Native structures remain primary; ARIA is limited to pagebreak purpose rather than duplicated heading/table roles.

The existing source-review API `/api/conversion/epub/projects/[projectId]/inputs`, tenant/project access, private storage, append-only review model and shared queue are reused. See the [combined delivery checkpoint](phases-08-09-checkpoint.md) for exact contracts, data/storage boundaries, source/guideline gates, deployment instructions and executed results.

## Acceptance evidence

epub-semantic-complex.test.ts page/landmark targets; real EPUBCheck 3.3; actual browser table/heading/math tree. Full regression: 1,876 passed, zero failed, eight opt-in skipped; the four new opt-in conformance checks were separately executed with real Java EPUBCheck and all four passed. Production webpack/TypeScript/static generation/standalone preparation passed. Controlled SQL/API models do not establish live MySQL or hosting readiness.

Bounded implementation acceptance is covered by the named fixtures. Browser accessibility-tree evidence is not a native screen-reader certification; target-reader/deployment checks remain separately recorded operational gates.

No production source upload, malware verdict, live migration, delivery email, charge or deployment is claimed. Original source documents and all original 300 roadmap prompts remain unchanged.
