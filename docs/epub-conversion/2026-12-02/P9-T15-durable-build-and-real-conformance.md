# P9-T15 — Deterministic package build and conformance smoke test

Date: 2026-12-02. Global task 135. Status: implementation_complete.

## Existing service → improvement

`lib/epub/build-store.ts`

Existing shared lease queue, private pending-file store, output versions, QA runs and project events → nonce-idempotent epub.package_build with frozen source/model/plan/guideline hashes. Actual pinned Java EPUBCheck diagnostics and output lineage persist atomically; access/context/lease changes prevent publication. Security stays pending and release remains false.

The existing source-review API `/api/conversion/epub/projects/[projectId]/inputs`, tenant/project access, private storage, append-only review model and shared queue are reused. See the [combined delivery checkpoint](phases-08-09-checkpoint.md) for exact contracts, data/storage boundaries, source/guideline gates, deployment instructions and executed results.

## Acceptance evidence

epub-build-store.test.ts; real four-case EPUBCheck harness; full regression and production standalone build. Full regression: 1,876 passed, zero failed, eight opt-in skipped; the four new opt-in conformance checks were separately executed with real Java EPUBCheck and all four passed. Production webpack/TypeScript/static generation/standalone preparation passed. Controlled SQL/API models do not establish live MySQL or hosting readiness.

Bounded implementation acceptance is covered by the named fixtures. Browser accessibility-tree evidence is not a native screen-reader certification; target-reader/deployment checks remain separately recorded operational gates.

No production source upload, malware verdict, live migration, delivery email, charge or deployment is claimed. Original source documents and all original 300 roadmap prompts remain unchanged.
