# P9-T12 — XHTML CSS SVG and media assembly

Date: 2026-12-02. Global task 132. Status: implementation_complete.

## Existing service → improvement

`lib/epub/semantic-assets.ts`

Existing source security/storage and SVG/raster validators → exact authorized source byte resolution, script-free generated XHTML/CSS, inspected static SVG and independently encoded PNG derivatives. Asset MIME changes and unavailable source objects fail; unsupported media requires a declared inspected core-image fallback or stays gated.

The existing source-review API `/api/conversion/epub/projects/[projectId]/inputs`, tenant/project access, private storage, append-only review model and shared queue are reused. See the [combined delivery checkpoint](phases-08-09-checkpoint.md) for exact contracts, data/storage boundaries, source/guideline gates, deployment instructions and executed results.

## Acceptance evidence

epub-semantic-assets.test.ts actual decoder/security/cancellation; real EPUBCheck assembled resources. Full regression: 1,876 passed, zero failed, eight opt-in skipped; the four new opt-in conformance checks were separately executed with real Java EPUBCheck and all four passed. Production webpack/TypeScript/static generation/standalone preparation passed. Controlled SQL/API models do not establish live MySQL or hosting readiness.

Bounded implementation acceptance is covered by the named fixtures. Browser accessibility-tree evidence is not a native screen-reader certification; target-reader/deployment checks remain separately recorded operational gates.

No production source upload, malware verdict, live migration, delivery email, charge or deployment is claimed. Original source documents and all original 300 roadmap prompts remain unchanged.
