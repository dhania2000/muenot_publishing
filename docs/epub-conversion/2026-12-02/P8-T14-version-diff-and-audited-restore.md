# P8-T14 — Undo revisions diff and provenance

Date: 2026-12-02. Global task 119. Status: implementation_complete.

## Existing service → improvement

`lib/epub/input-review-store.ts`

Existing append-only conversion_input_reviews → exact version/hash/revision CAS, source-mapped last-version diff and restore as a new audited version. Baseline/source/security/authority rechecks prevent cross-context restore; old versions/assets remain intact and approval clears.

The existing source-review API `/api/conversion/epub/projects/[projectId]/inputs`, tenant/project access, private storage, append-only review model and shared queue are reused. See the [combined delivery checkpoint](phases-08-09-checkpoint.md) for exact contracts, data/storage boundaries, source/guideline gates, deployment instructions and executed results.

## Acceptance evidence

epub-input-store.test.ts semantic persistence/restore/concurrency/audit rollback cases. Full regression: 1,876 passed, zero failed, eight opt-in skipped; the four new opt-in conformance checks were separately executed with real Java EPUBCheck and all four passed. Production webpack/TypeScript/static generation/standalone preparation passed. Controlled SQL/API models do not establish live MySQL or hosting readiness.

Bounded implementation acceptance is covered by the named fixtures. Browser accessibility-tree evidence is not a native screen-reader certification; target-reader/deployment checks remain separately recorded operational gates.

No production source upload, malware verdict, live migration, delivery email, charge or deployment is claimed. Original source documents and all original 300 roadmap prompts remain unchanged.
