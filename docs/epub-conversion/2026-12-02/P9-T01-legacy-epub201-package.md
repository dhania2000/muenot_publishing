# P9-T01 — EPUB 2.0.1 package profile

Date: 2026-12-02. Global task 121. Status: verification_partial.

## Existing service → improvement

`lib/epub/package-builder.ts`

Existing private output versions/shared queue → real reflowable EPUB 2.0.1 package with OPF 2.0, NCX/guide, core images and XHTML 1.1-safe projections. EPUB 3 note/math structural losses require saved legacy-loss acknowledgement and reviewed text fallback. No legacy multimedia parity is claimed.

The existing source-review API `/api/conversion/epub/projects/[projectId]/inputs`, tenant/project access, private storage, append-only review model and shared queue are reused. See the [combined delivery checkpoint](phases-08-09-checkpoint.md) for exact contracts, data/storage boundaries, source/guideline gates, deployment instructions and executed results.

## Acceptance evidence

real EPUBCheck 5.3.0 simple/complex 2.0.1 pass and deliberately broken package rejection. Full regression: 1,876 passed, zero failed, eight opt-in skipped; the four new opt-in conformance checks were separately executed with real Java EPUBCheck and all four passed. Production webpack/TypeScript/static generation/standalone preparation passed. Controlled SQL/API models do not establish live MySQL or hosting readiness.

Real version-appropriate EPUBCheck passes. An actual EPUB 2 reference-reader run is still required.

No production source upload, malware verdict, live migration, delivery email, charge or deployment is claimed. Original source documents and all original 300 roadmap prompts remain unchanged.
