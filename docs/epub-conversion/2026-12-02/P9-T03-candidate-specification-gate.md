# P9-T03 — EPUB 3.4 candidate profile

Date: 2026-12-02. Global task 123. Status: implementation_complete.

## Existing service → improvement

`lib/epub/planning-capabilities.ts`

Existing candidate planning feature flag → updated current W3C 3.4 Candidate Recommendation Draft pin dated 2026-12-01. Candidate package/roll features remain gated without a verified reader/feature implementation. Validator recognition is not treated as Recommendation compliance or reader support.

The existing source-review API `/api/conversion/epub/projects/[projectId]/inputs`, tenant/project access, private storage, append-only review model and shared queue are reused. See the [combined delivery checkpoint](phases-08-09-checkpoint.md) for exact contracts, data/storage boundaries, source/guideline gates, deployment instructions and executed results.

## Acceptance evidence

epub-semantic-book.test.ts gated profiles; primary W3C specification check recorded in checkpoint. Full regression: 1,876 passed, zero failed, eight opt-in skipped; the four new opt-in conformance checks were separately executed with real Java EPUBCheck and all four passed. Production webpack/TypeScript/static generation/standalone preparation passed. Controlled SQL/API models do not establish live MySQL or hosting readiness.

Bounded implementation acceptance is covered by the named fixtures. Browser accessibility-tree evidence is not a native screen-reader certification; target-reader/deployment checks remain separately recorded operational gates.

No production source upload, malware verdict, live migration, delivery email, charge or deployment is claimed. Original source documents and all original 300 roadmap prompts remain unchanged.
