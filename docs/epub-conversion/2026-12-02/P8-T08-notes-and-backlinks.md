# P8-T08 — Footnotes endnotes pop-up notes backlinks

Date: 2026-12-02. Global task 113. Status: implementation_complete.

## Existing service → improvement

`lib/epub/semantic-render.ts`

Existing normalized note/link blocks → typed footnote/endnote aside and noteref semantics with current-owner cross-chapter hrefs and backlinks. Duplicate IDs, missing targets and orphan notes block approval; EPUB 2 has declared readable structural downgrade.

The existing source-review API `/api/conversion/epub/projects/[projectId]/inputs`, tenant/project access, private storage, append-only review model and shared queue are reused. See the [combined delivery checkpoint](phases-08-09-checkpoint.md) for exact contracts, data/storage boundaries, source/guideline gates, deployment instructions and executed results.

## Acceptance evidence

epub-semantic-complex.test.ts; real EPUBCheck fixtures; browser link accessibility-tree fixture. Full regression: 1,876 passed, zero failed, eight opt-in skipped; the four new opt-in conformance checks were separately executed with real Java EPUBCheck and all four passed. Production webpack/TypeScript/static generation/standalone preparation passed. Controlled SQL/API models do not establish live MySQL or hosting readiness.

Bounded implementation acceptance is covered by the named fixtures. Browser accessibility-tree evidence is not a native screen-reader certification; target-reader/deployment checks remain separately recorded operational gates.

No production source upload, malware verdict, live migration, delivery email, charge or deployment is claimed. Original source documents and all original 300 roadmap prompts remain unchanged.
