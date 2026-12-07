# EPUB conversion implementation tracker

This directory tracks the 300 sequential tasks supplied in `Muenot_EPUB_300_Tasks_Download.docx`. The source SHA-256, original task text and all 300 task IDs are preserved in [roadmap.json](roadmap.json). Its task order is authoritative. A completed specification is not an implemented conversion engine.

The initial audit baseline is commit `0cf661d69040185aeb5ffd73d23700a80d9f4f76`, inspected 29 October 2026. Later task reports record subsequent implementation changes. The documents under [2026-10-29](2026-10-29/) supersede conflicting findings in the older P1-T01–T03 reports at this directory's root. Those older reports remain historical evidence. Their missing-roadmap blocker B1 is resolved by the supplied DOCX and the imported catalogue; their provisional workstreams are not the task numbering authority.

## Phase delivery and historical batches

The latest user instruction prioritizes completing the 51 partial tasks before starting any of tasks 226–300. The [partial closure checkpoint](2026-12-07/partial-closure-checkpoint.md) closes 8 bounded acceptances and records the remaining 43 individually. Phases 14 and 15 (196–225) remain the preceding combined delivery. Earlier phase-wise and ten-task deliveries remain historical evidence. Preserve original task order and all 300 prompts. Historical batches 1–4 below remain evidence of earlier delivery. Record unresolved acceptance honestly; a pending native/integration check does not become complete merely because implementation exists.

| Batch | Global numbers | Task range | Evidence |
| --- | --- | --- | --- |
| 1 | 1–10 | P1-T01–P1-T10 | [Batch 1 report](2026-10-29/batch-01-report.md) |
| 2 | 11–20 | P1-T11–P2-T05 | [Checkpoint report](2026-10-29/batch-02-report.md) and [intake closure](2026-10-29/P2-T05-intake-integration.md): complete |
| 3 | 21–30 | P2-T06–P2-T15 | [Batch 3 checkpoint](2026-10-30/batch-03-report.md): 9 complete, Task 30 verification partial |
| 4 | 31–40 | P3-T01–P3-T10 | [Batch 4 report](2026-10-30/batch-04-report.md) |
| Phase 3 closure | 41–45 | P3-T11–P3-T15 | [Phase 3 completion](2026-10-30/phase-03-completion.md) |
| Phase 4 checkpoint | 46–60 | P4-T01–P4-T15 | [Guideline checkpoint](2026-10-30/phase-04-checkpoint.md): 14 complete, P4-T15 verification partial |
| Phase 5 | 61–75 | P5-T01–P5-T15 | [Source import completion](2026-10-30/phase-05-completion.md) |
| Phase 6 | 76–90 | P6-T01–P6-T15 | [Content preflight and corrections](2026-10-30/phase-06-completion.md) |
| Phase 7 | 91–105 | P7-T01–P7-T15 | [Production workflow checkpoint](2026-12-02/phase-07-checkpoint.md); conversion/revised-output verification partial |
| Phases 8–9 combined | 106–135 | P8-T01–P9-T15 | [Thirty-task checkpoint](2026-12-02/phases-08-09-checkpoint.md): 25 complete, 5 reader-verification partial |
| Phases 10–11 combined | 136–165 | P10-T01–P11-T15 | [Layout checkpoint](2026-12-02/phases-10-11-checkpoint.md): 19 complete, 11 partial |
| Phases 12–13 combined | 166–195 | P12-T01–P13-T15 | [Enhanced and scholarly checkpoint](2026-12-04/phases-12-13-checkpoint.md): 14 complete, 16 verification partial |
| Phases 14–15 combined | 196–225 | P14-T01–P15-T15 | [Accessibility and language checkpoint](2026-12-05/phases-14-15-checkpoint.md): 15 complete, 15 verification partial |
| Phases 16–20 | 226–300 | Original phase/task order in roadmap.json | Pending |

Phase 1 is documentation only, as the supplied prompts require. No runtime, database, dependency or production setting is changed by that phase. Phase 2 provides the EPUB overview, requirements pages, selectors, saved wizard and private held-project submission. Sources remain pending security review; no conversion job or charge is created. The workbench now includes scoped dashboards, configuration revisions, safe stored preview/report views, feedback/decisions and administrator assignment/templates. Private resumable intake, safe ZIP manifests, scoped enquiry capture and expanded metadata are also implemented. Compatibility review, reader/AT plans, timezone-aware service requests, immutable metadata preflight and private receipt notices are implemented. Optional receipt email reuses the existing mail transport and queue; it is disabled unless configured. Metadata preflight is distinct from conversion execution. Optional client files, named approved client profiles, per-book selections, source OCR/review, traceable rules, conflicts and exact-output compliance/deviation reports are implemented. Bounded source adapters, real local scanned-PDF OCR, same-project XSD validation, selected tables, safe raster/SVG/TIFF import, media timing and immutable source/dependency reports are implemented. Source preflight, page routing, source-mapped structure/language analysis, assigned versioned correction review and optional consent-gated structural hints are implemented. Production lifecycle, dependent role tasks, client book orders, queue aging, recorded service clocks, quotations, scoped notices and measured project reporting are implemented. Approved semantic editing, audited restore, deterministic EPUB 2.0.1/3.3 package builds and real EPUBCheck validation are implemented. Reviewed reflowable/fixed/mixed and gated candidate-roll generation, source geometry, conservative CSS, separate companion editions and diagnostic visual QA are implemented. Reviewed enhanced media, SMIL, optional stateless interactions, scholarly source preservation, local MathML/SVG output, citations/terms and assigned domain-review gates are implemented. Accessibility targets, output-bound WCAG/manual observation packs, real optional Ace validation, preserved Unicode/language/direction/ruby, explicit locale labels and private rights-checked font inspection/subsetting are implemented. Native language/reader proofs remain separate. Overall: 182 complete (15 specification and 167 implementation), 43 partial, 75 not started. Task 60 now has real no-guideline conversion acceptance; see the closure checkpoint and exact-output evidence. Task 30 needs native screen-reader and remaining state verification. Live database/hosting, target EPUB readers and the full automatic source-to-delivery pipeline remain separate gates; the approved-model builder is installed.

## Shared rules

- Source-specific guidelines are optional at submission. Absent guidelines mean the standard profile and guideline compliance “not applicable”. Supplied applicable rules require review, application and verification as separate states.
- Use the existing conversion URLs and shared storage/job infrastructure; do not create another navigation tree or copy Alt Text's domain tables.
- Treat standards support, engine availability, test evidence, reader compatibility and deployment readiness as separate facts.
- Do not expose uploaded publications to public URLs, execute imported scripts, remove DRM or invent licensing/tool availability.
- Each task document identifies actual source paths, proposed improvements, requirement IDs, verification and unresolved dependencies. Acceptance describes the task's deliverable, not completion of later phases.
