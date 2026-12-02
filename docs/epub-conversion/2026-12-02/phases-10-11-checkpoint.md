# Phases 10–11 — reflowable and fixed-layout delivery

Date: 2026-12-02. Tasks 136–165 are delivered together as the requested next thirty-task commit/push. Nineteen bounded tasks have implementation acceptance; eleven retain reader/source/font capability or verification partials. These partials are not counted as fully complete.

| ID | Task evidence | Checkpoint |
| --- | --- | --- |
| P10-T01 | [Reflowable output templates](P10-T01-reflowable-book-templates.md) | implementation_complete |
| P10-T02 | [Semantic HTML chapter conversion](P10-T02-complete-semantic-chapter-projection.md) | implementation_complete |
| P10-T03 | [Responsive CSS generation](P10-T03-conservative-responsive-css.md) | verification_partial |
| P10-T04 | [Dynamic text resizing](P10-T04-reader-text-override-preview.md) | implementation_complete |
| P10-T05 | [Paragraph spacing and alignment](P10-T05-paragraph-spacing-and-alignment.md) | implementation_complete |
| P10-T06 | [Multi-level headings styles](P10-T06-heading-style-and-outline-consistency.md) | implementation_complete |
| P10-T07 | [Ordered unordered nested lists](P10-T07-semantic-nested-list-labels.md) | verification_partial |
| P10-T08 | [Responsive image scaling and wrapping](P10-T08-responsive-figures-and-readable-detail.md) | implementation_complete |
| P10-T09 | [Responsive table rendering](P10-T09-narrow-tables-and-alternatives.md) | implementation_complete |
| P10-T10 | [Footnotes endnotes and cross-reference rendering](P10-T10-cross-chapter-note-reading-flow.md) | verification_partial |
| P10-T11 | [Hyperlinks and bookmarks](P10-T11-internal-link-integrity-and-url-hygiene.md) | implementation_complete |
| P10-T12 | [Chapter splitting and reading flow](P10-T12-atomic-chapter-thresholds.md) | implementation_complete |
| P10-T13 | [Image resolution and media optimization](P10-T13-approved-image-transcoding-policy.md) | implementation_complete |
| P10-T14 | [Reading theme and user font compatibility](P10-T14-theme-and-user-font-preview.md) | implementation_complete |
| P10-T15 | [Reflowable end-to-end regression suite](P10-T15-representative-reflowable-regression.md) | verification_partial |
| P11-T01 | [Fixed Layout EPUB profile definitions](P11-T01-reviewed-fixed-layout-profile.md) | implementation_complete |
| P11-T02 | [Pre-paginated page generation](P11-T02-stable-prepaginated-pages.md) | verification_partial |
| P11-T03 | [Viewport dimensions and aspect ratio](P11-T03-page-viewport-and-aspect-geometry.md) | implementation_complete |
| P11-T04 | [Portrait landscape and orientation preferences](P11-T04-orientation-hints-and-fallback.md) | implementation_complete |
| P11-T05 | [Single page and double-page spreads](P11-T05-binding-direction-and-spread-pairing.md) | implementation_complete |
| P11-T06 | [Full-bleed imagery and safe areas](P11-T06-bleed-and-critical-safe-areas.md) | implementation_complete |
| P11-T07 | [Print-page coordinate reconstruction](P11-T07-source-coordinate-and-idml-provenance.md) | verification_partial |
| P11-T08 | [Image-based versus positioned-text pages](P11-T08-image-and-selectable-text-treatment.md) | implementation_complete |
| P11-T09 | [Children's picture book layouts](P11-T09-picture-book-page-workflow.md) | verification_partial |
| P11-T10 | [Comics manga and graphic novels](P11-T10-graphic-page-sequence-and-rtl.md) | verification_partial |
| P11-T11 | [EPUB 3.4 roll layout profile](P11-T11-gated-candidate-roll-package.md) | implementation_complete |
| P11-T12 | [Mixed fixed and reflowable spine](P11-T12-mixed-spine-rendering-policies.md) | verification_partial |
| P11-T13 | [Multiple renditions and fallback profiles](P11-T13-separate-approved-rendition-deliverables.md) | implementation_complete |
| P11-T14 | [Fixed layout compression and quality](P11-T14-fixed-artwork-quality-and-size.md) | verification_partial |
| P11-T15 | [Fixed and mixed visual fidelity regression](P11-T15-visual-source-overlay-release-gates.md) | verification_partial |

## Existing infrastructure and data contracts

The existing `EpubSemanticEditor`, `/api/conversion/epub/projects/[projectId]/inputs`, `conversion_input_reviews`, shared `epub.package_build` worker, private source/output storage, output versions and QA are extended. No new table, route, generic worklist or mail/billing workflow is created. New optional semantic JSON fields are `book.publication` and `chapter.page`. Old semantic books remain valid with the default trade/reflowable presentation. Package builder version is `2026.12.02.2`.

New strictly typed semantic commands are `publication`, `page`, `position`, `page_review`, `paginate` and `split_auto`, under the existing expected revision/version/SHA and accountable reason contract. Every change creates an append-only version and invalidates approval. Page comparisons also bind source baseline, chapter blocks/geometry, publication settings and typography; changing any bound input invalidates that page review. Human comparison is identified as human evidence, not an automated native-renderer pass. A reflowable companion can bypass inapplicable fixed-page checks only as a separately acknowledged rendition; it retains all actual content.

Publication templates expose bounded paragraph spacing/indent/hanging/alignment, heading ratio, ordered marker, figure placement/width and image policy. Numeric/enumerated generated CSS supports reader colors/fonts and large text; it never executes imported CSS. Dynamic preview controls independently simulate four themes, 100/200/400% text and inherited/serif/sans-serif/monospace font. Source paragraph text, intentional preformatted whitespace, links and IDs remain independent of visual spacing.

The independent XML audit checks every generated internal file/fragment and duplicate ID, and verifies that each retained source block is actually projected. Caption references link to retained original caption blocks instead of suppressing/moving them. Nonempty merged-cell placeholders cannot silently disappear. External URLs remain protocol-sanitized and explicitly not_network_checked; the server performs no arbitrary link-rot request. Top-level threshold splitting preserves atomic tables/lists/equations and stable references; an oversized atomic block stays whole for review.

## Fixed, mixed, roll and rendition boundaries

Pages carry dimensions, orientation/spread, safe inset, image/positioned treatment, general/picture-book/comic workflow, faithful/adapted source relationship, tolerance, bounded frames and exact review. Dimensions are bounded to 20 megapixels/page, at most 1,000 positioned objects/page; non-reflowable builds cap at 30 designed pages/80 million total pixels. Larger projects require explicit bounded source/work partitioning rather than unbounded rendering. Rotation, safe-area, missing block, nested placement, out-of-page and faithful-source deviations block review. Text cannot be marked noncritical bleed art. All original visible blocks must have a frame or a positioned ancestor; image-only treatment cannot conceal retained text.

Actual PDF source rectangles are reused from the existing parser and mapped into page viewports. Affine scale/rotation/translation utilities and IDML frame transform/geometric-bound provenance are retained for source comparison. General IDML threaded paragraph allocation and licensed print rendering are not guessed. A page can be an explicitly adapted composition with human review; that is not labeled a faithful print reconstruction.

EPUB 3.3 fixed output uses `rendition:layout=pre-paginated` and per-document viewport; mixed output uses real item-level layout overrides. Covers/pairs follow stable spine order with centered first page and LTR/RTL side assignment, plus explicit side preferences. Orientation and spread hints do not alter source geometry or promise that every device honors them. Fixed pages retain selectable semantic text when present, while image-only accessibility trade-offs remain visible. Proprietary store panel zoom, speech-balloon segmentation, narration/SMIL and device touch behavior remain gated.

The optional roll output follows the current [EPUB 3.4 Candidate Recommendation Draft](https://www.w3.org/TR/2026/CRD-epub-34-20261201/): global roll layout with fixed document viewports and no conflicting orientation/spread overrides. It requires saved candidate/roll acknowledgments and `EPUB_EXPERIMENTAL_34_BUILD_ENABLED=true`. The stable baseline remains [EPUB 3.3](https://www.w3.org/TR/2026/REC-epub-33-20260113/). Both specifications were checked on 2026-12-02; candidate support is not a final Recommendation or a reader guarantee.

Multiple renditions are independently approved/named deliverables through the same build queue, not an invented multi-rootfile selection mechanism. The primary fixed file remains immutable; a new source-identical model version may generate a `reflowable-companion` edition only with explicit multiple-renditions selection/acknowledgment. Each output records actual layout, model/source identity, profile, image metrics, references and tool evidence. Mandatory client rules are checked against generated bytes and cannot be bypassed by choosing a companion.

## Image quality, source overlays and output approval

Source image bytes remain immutable and current same-project security/checksum checks gate loading. Lossless PNG re-encoding is default. Explicit reviewed downsampling must remain above the approved minimum scale; detailed illustrations retain full source pixels and require a readable long description. Before/after dimensions, byte sizes, scale and hashes are recorded. Pixel crops use a separate inspected authorized alternative, not destructive source replacement. Licensed embedded-font subsetting is absent and remains a task partial; no font rights or native text fidelity are invented.

The bounded canvas compositor generates **diagnostic** page PNGs and flags text/caption overflow. A selected current private reference image can be compared at exact viewport dimensions; reference/output hashes, changed-pixel ratio and normalized error bind the result. Invalid dimensions, excessive change or critical geometry prevent output persistence. No reference gives unavailable, never pass. Reference-only assets are not added to the publication manifest.

Diagnostic comparison is separate from actual EPUB-reader rendering. Fixed/mixed/roll outputs add existing artifact-bound `layout_visual` and `layout_reader` QA records. Reader evidence starts unavailable. Existing workbench approval and production quality gates now require both additional reports for those layouts, as well as EPUBCheck/Ace. Thus a structural validator pass or human geometry note cannot authorize delivery when real reader evidence is absent. Outputs still start security pending. The full automatic pipeline remains reported unavailable separately from this installed approved-model builder.

## Executed evidence

- Full regression: **1,904 passed, zero failed, 19 opt-in skipped; 201 passing files, six skipped, 207 total**. Fifteen of the skips are the package conformance cases run separately below; the earlier four unrelated opt-in skips remain.
- Real Java EPUBCheck: **15/15 passed**. Supported legacy/simple/complex output and deliberately invalid OPF/spine rejection remain covered. New checks validate fixed, mixed, candidate roll, three reflowable templates and all five fiction/nonfiction/textbook/figure-rich/accessible sample books. Stable profiles use pinned 5.3.0; candidate roll uses pinned 5.4.0. Actual fixture/report hashes and profiles are recorded in `layout-validation-evidence.json`.
- Actual PDF normalization maps measured native source text into page frames while preserving the source hash. Geometry/affine/rotation, LTR/RTL spreads, source coverage, atomic split, invalid dimensions, unpositioned/critical clipping, stale page review and source deviation have positive/negative tests.
- Actual PNG tests exercise unchanged/shifted/dimension-mismatched references and unavailable source evidence. The owned detailed chart remains 800×600/full scale. Approved downsample floors, private clean source identity and cancellation checks remain covered.
- Actual worker/controlled SQL tests generate separately named fixed and reflowable editions, preserve the original output, record unavailable visual/native QA honestly and retain pending security. These are not live MySQL or deployment tests.
- Browser component fixture uses actual generated XHTML/CSS and synthetic private API responses. At narrow 400% default text: body width/scrollWidth 240/240, font 64px; sepia 200%: 287/287, font 32px. Custom monospace/high contrast 400%: 252/252, font 52px. Wide monospace 100%: 784/784. Exact fixed page is 600×800; heading frame (40,40,520,60) and paragraph frame (40,140,520,120) match measured geometry after resetting default heading margins. Controls expose page dimensions, source snapshot/tolerance and source comparison evidence. This is not native reader, touch-device or spoken AT certification.
- Production webpack/TypeScript/static generation (266 pages), traces and standalone preparation pass. Local runtime Node 24.22.1/Java 17; hosting Node 22 was not locally executed. Existing standalone XSD pass/fail smoke is checked before push. No live database schema/environment change, production upload, malware scan, email, payment or deployment was made.

## Partial acceptance and next original task

P10-T03/T07/T10/T15 require native reader/CSS/AT flows or the full reader matrix. P11-T02/T07/T09/T10/T12/T14/T15 require native print/reader/touch evidence, licensed IDML allocation/rendering, narration capability or licensed font subsetting as specified in their task reports. All eleven remain partial; the unsupported capabilities are explicit. Earlier nine partials are retained rather than silently upgraded.

Totals: **145 complete (15 specification + 130 implementation), 20 partial, 135 pending**. Original 300 prompts/IDs/order/titles and DOCX SHA remain unchanged. Next original task is P12-T01, global 166.
