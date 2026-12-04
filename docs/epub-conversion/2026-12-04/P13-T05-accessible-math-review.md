# P13-T05 — Accessible math and speech descriptions

Date: 2026-12-04. Original global task 185. Status: verification_partial.

## Existing service → improvement

`lib/epub/semantic-render.ts`: Semantic MathML, readable explanations and explicit SVG/text representations are retained. Scientific outputs require separate output-bound reader QA rather than a claim of accessible speech from a visual image.

The existing semantic editor/private input route, immutable source store, append-only model review history, shared build queue and artifact-bound output QA are reused. Expected project revision/model version/SHA, current tenant/project authority, source security and audit reasons remain mandatory. Optional approved client rules continue to be applied to actual generated output. No new billing, mail, task queue or public source store is introduced.

## Requirements and acceptance

P13-T05-R1/R2 refer to the original task's ordered required-work items in `../roadmap.json`; the original prompt is unchanged. Implementation, samples, trust boundaries, validator evidence and release limits are recorded in the [combined checkpoint](phases-12-13-checkpoint.md).

No real screen-reader math speech/navigation acceptance is recorded. No generated math speech or reader pronunciation lexicon is activated.

Relevant executed fixtures: `test/publishing/epub-enhanced.test.ts`, `epub-enhanced-safety.test.ts`, `epub-enhanced-conformance.test.ts`, `epub-scholarly.test.ts`, and the extended existing build/input-store tests. Exact actual artifact/validator hashes are in [enhanced-science-validation-evidence.json](enhanced-science-validation-evidence.json).

Full regression: 1,930 passed, zero failed, 28 opt-in skipped (204 passing files, seven skipped; 211 total). Twenty-four real package cases are checked separately: the previous fifteen package/layout cases and nine enhanced/scholarly cases. The script-free quiz's initial incorrect `scripted` declaration was fixed and its real validator case rerun; only corrected evidence is used for acceptance.

## Deployment and rollback

Local builder version `2026.12.02.3` adds optional semantic fields; older saved models remain readable. The isolated renderer and its pinned local font/runtime files are included in standalone output. Disable built-in interactions or the SVG renderer with their documented deployment switches to retain static/review-gated behavior. Do not fabricate a successful build for an SVG-only model when the renderer is unavailable. No migration, production environment change, customer upload, malware verdict, live database acceptance or release was performed. Reverting this batch requires review of any newly authored semantic versions; source/output evidence remains immutable.
