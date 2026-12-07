# Partial EPUB task closure checkpoint

Recorded 7 December 2026; implementation and reader observations executed 6 December 2026. Baseline: `c2171e094420df2542ca0257c1c30997cb81a417`.

Eight of the previous 51 partial tasks now meet their bounded acceptance: **60, 92, 102, 121, 125, 138, 219 and 221**. Totals: **182 complete, 43 verification partial, 75 pending**. Tasks 226–300 have not been started. All 300 original prompts, IDs, ordering and source DOCX SHA are unchanged. Historical phase reports retain their original dated findings; this checkpoint supersedes only the acceptance findings identified here.

See [the individual audit of all 51 tasks](partial-acceptance-audit.json) and [exact-output verification evidence](partial-verification-evidence.json). Completion of a bounded reader/package task does not imply production release, certified accessibility, native-language approval or a fully automatic source-to-delivery engine.

## Existing service to improvement

| Existing path | Improvement and reason |
| --- | --- |
| `lib/epub/workflow-store.ts`, `production-workflow.ts`, new `workflow-build-evidence.ts` | Connect existing approved-model package jobs and actual checksummed outputs to the existing stage graph. Bind source/model/plan/guideline revisions, current validation and security state. Preserve source review across output updates while invalidating obsolete downstream proof. Block stale build retries and reuse after rework. |
| `lib/epub/build-store.ts` | Allow the current approved-model builder in queued/running workflow states; preserve cancellation and stale-context rejection. This resolves a lifecycle deadlock between the existing queue and builder. |
| `components/publishing/conversion/epub/epub-production-workflow.tsx` | Distinguish available reviewed-model packaging from the still-unavailable full automatic pipeline. Existing page and API envelopes are reused. |
| `lib/epub/accessibility-output.ts` | Emit truthful baseline EPUB3 discovery facts even without an enabled assessment target. Actual no-guideline Ace tests exposed missing discovery metadata. Assessment remains disabled and no conformance is asserted. EPUB2 handling remains separate. |
| `lib/epub/semantic-render.ts` | Permit reader-generated blob URLs for styles/fonts/images/media under existing restrictive CSP. Actual EPUB.js reading exposed blocked packaged resources. Imported scripts remain disabled. Separate vertical inline direction from page progression so Japanese ruby starts at the top-right. |
| `lib/epub/package-builder.ts` | Advance deterministic builder version to `2026.12.06.1` to identify changed output behavior. |
| Existing workflow/build/accessibility/language test files | Add genuine lifecycle, stale-proof, revision preservation, CSP, metadata and vertical direction regressions. |
| New `epub-partial-default-acceptance.test.ts` | Real owned HTML normalization, versioned no-client standard resolution, approved model, real packaging and real EPUBCheck/Ace on original and revised output. The no-guideline test forbids client-file database queries. |
| New `epub-reader-font-conformance.test.ts` and `fixtures/prepare-reader-fonts.py` | Real OFL font regular/bold instancing, rights evidence, subsetting, cmap coverage, exact mappings and actual EPUBCheck/Ace. Font tools/reader remain outside runtime dependencies. |

No new route, domain table or duplicate job queue is introduced. Additive workflow response facts include `approvedModelBuilderAvailable` and `executionMode: reviewed-model`; `converterAvailable` continues to describe the full automatic pipeline. The existing revision/version/evidence compare-and-swap contract includes current builds/jobs so stale mutations cannot approve an obsolete snapshot. Live database and deployment integration remain unverified.

## Bounded acceptance closures

| Task | Executed acceptance |
| --- | --- |
| P4-T15 / 60 | Real original/revised no-guideline EPUB3 outputs pass EPUBCheck and Ace. The versioned standard and client compliance `not_applicable` are auditable; later guideline behavior remains covered by existing tests. |
| P7-T02 / 92 | Sample profiles retain one dependency graph and connect actual existing package-build jobs. Running/failed/completed, unavailable adapters, stale retry and superseded outputs have explicit guards. No full automatic ingestion-to-delivery claim. |
| P7-T12 / 102 | Store fixtures preserve original artifacts, QA, approval and old approved quote; new affected proofs/quote approval invalidate. Real revised source/output hashes differ and both exact editions independently pass validators. There is no billed fixture or external financial event; billing execution is not claimed. |
| P9-T01 / 121 | Actual simple and complex EPUB2 files validate with the correct profile and open through EPUB.js OPF/NCX. Text, table, note labels, images and readable math fallback are observed. EPUB3-only features are not claimed for EPUB2. |
| P9-T05 / 125 | Actual mimetype/container/rootfile archives open in validator and web reader. Existing malformed path/case/duplicate safety tests pass. Multi-rootfile output is not fabricated. |
| P10-T03 / 138 | Five actual genre books read at 320px and 400% text with contrast theme. Body text fits its reader width and packaged images load. A 15px outer reader scrollbar overflow is recorded, rather than claiming every reader chrome element fits. |
| P15-T09 / 219 | Actual vertical Japanese/ruby EPUB3 validates and displays top-right in supported paginated EPUB.js mode. An explicitly reviewed EPUB2 horizontal ruby fallback also validates and opens. Scrolled-doc vertical mode is unsupported. |
| P15-T11 / 221 | Real OFL Noto Devanagari 400/700 subsets have zero missing cmap entries and smaller output. Actual EPUBCheck/Ace pass; both embedded faces load and source Hindi/Latin reads visually at 200% without tofu. Qualified native-language proof is a separate, still-open task. |

## Verification

- Full regression: **1,985 passed, 56 skipped, zero failed**, 209 passing and 11 skipped files. Optional tool checks are executed separately below.
- Actual optional tools: **65 tests passed across 10 files**, zero failures. These include real stable/candidate EPUBCheck packages, real Ace positive/negative controls, no-guideline original/revised packages, font tools and the real-font EPUB. Counts are test cases; some cases invoke multiple validators or build multiple editions.
- Production `next build --webpack`: passed, including TypeScript, page generation and standalone preparation.
- Built standalone workers: valid/invalid XSD accepted/rejected as expected; complete local MathJax 4.1.3 expression and licence check passed; font subsetting and actual Ace passed.
- Local raw execution logs: `epub-partial-closure-regression.log`, `epub-partial-closure-real.log`, `epub-partial-closure-build.log` in the private work directory. Validator findings, raw Ace reports and artifact SHA-256 values are retained in the linked evidence JSON.
- Quiet actual archive reader: [EPUB.js 0.3.93](https://github.com/futurepress/epub.js), with imported scripts disabled. Actual archive/OPF/NCX parsing, navigation, rendered DOM and visual observations were used. This is web-reader evidence, not Thorium, a screen reader, specialist source review or certification.

## Remaining acceptance and operational limits

All remaining 43 tasks are listed individually in the audit. They need actual assistive-technology observations, fixed/mixed source fidelity, media playback/synchronization, scholarly/schema comparison or qualified language/domain review. Automated validation does not substitute for those checks. The user confirmed that qualified reviewer reports are unavailable and requested that the screen reader be closed; it remains off and no spoken acceptance is claimed.

The mixed fixed/reflow fixture still overflows in EPUB.js after its viewport rewrite, so P11-T12 remains partial. Vertical scrolled-doc mode produces a zero-height reading frame and is unsupported; the tested profile is paginated. A scholarly reading attempt used an old pre-fix CSP archive and is excluded from acceptance. No current math/science reader task is closed from that observation.

Private output scan status, independent QA, owner acceptance and delivery receipt gates remain necessary. Passing package checks does not authorize release, establish a clean production scan or prove live hosting/database behavior. Test artifacts contain owned synthetic source and OFL fonts; customer publications were not exposed. Reader/test dependencies stay outside the application dependency graph.
