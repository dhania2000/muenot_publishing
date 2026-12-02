# P8-T11 — Equation formula and special character editor

Date: 2026-12-02. Global task 116. Status: verification_partial.

## Existing service → improvement

`lib/epub/semantic-edit.ts`

Existing vetted math validation/sanitizer → editable LaTeX or presentation MathML, original notation/provenance, readable fallback, numbering/label and separate specialist review. Notation changes always clear the specialist flag, even if the same request attempts to approve it. Unsafe MathML is rejected.

The existing source-review API `/api/conversion/epub/projects/[projectId]/inputs`, tenant/project access, private storage, append-only review model and shared queue are reused. See the [combined delivery checkpoint](phases-08-09-checkpoint.md) for exact contracts, data/storage boundaries, source/guideline gates, deployment instructions and executed results.

## Acceptance evidence

epub-semantic-complex.test.ts; actual MathML browser accessibility tree; real EPUBCheck. Full regression: 1,876 passed, zero failed, eight opt-in skipped; the four new opt-in conformance checks were separately executed with real Java EPUBCheck and all four passed. Production webpack/TypeScript/static generation/standalone preparation passed. Controlled SQL/API models do not establish live MySQL or hosting readiness.

Target EPUB reader equation/symbol fidelity has not been executed. Browser MathML/accessible structure and real package validation pass; native reader acceptance remains pending.

No production source upload, malware verdict, live migration, delivery email, charge or deployment is claimed. Original source documents and all original 300 roadmap prompts remain unchanged.
