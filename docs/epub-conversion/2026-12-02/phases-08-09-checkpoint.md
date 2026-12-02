# Phases 8–9 — thirty-task delivery checkpoint

Date: 2026-12-02. Global tasks 106–135 are implemented as one combined commit/push, following the latest user instruction. Twenty-five bounded tasks have implementation acceptance; five retain explicit reader-verification partial status. This is not a claim that all 300 tasks or all EPUB reader/device capabilities are finished.

| ID | Task evidence | Checkpoint |
| --- | --- | --- |
| P8-T01 | [Normalized semantic document model](P8-T01-normalized-semantic-book.md) | implementation_complete |
| P8-T02 | [Visual editor with source inspection](P8-T02-visual-and-source-editor.md) | implementation_complete |
| P8-T03 | [Chapter and section editor](P8-T03-chapters-sections-and-spine.md) | implementation_complete |
| P8-T04 | [Heading hierarchy editor](P8-T04-semantic-heading-outline.md) | implementation_complete |
| P8-T05 | [Paragraph list quote and blocks](P8-T05-paragraphs-and-nested-blocks.md) | implementation_complete |
| P8-T06 | [Complex table editor](P8-T06-complex-tables-and-repair.md) | implementation_complete |
| P8-T07 | [Image figure caption media editor](P8-T07-figures-captions-and-rights.md) | implementation_complete |
| P8-T08 | [Footnotes endnotes pop-up notes backlinks](P8-T08-notes-and-backlinks.md) | implementation_complete |
| P8-T09 | [Internal external links and anchors](P8-T09-safe-links-and-anchors.md) | implementation_complete |
| P8-T10 | [TOC page list and landmarks editor](P8-T10-toc-page-list-and-landmarks.md) | implementation_complete |
| P8-T11 | [Equation formula and special character editor](P8-T11-reviewed-math-and-symbols.md) | verification_partial |
| P8-T12 | [Stylesheets typography preview](P8-T12-controlled-typography-preview.md) | implementation_complete |
| P8-T13 | [Search replace with structural rules](P8-T13-bounded-search-and-replace.md) | implementation_complete |
| P8-T14 | [Undo revisions diff and provenance](P8-T14-version-diff-and-audited-restore.md) | implementation_complete |
| P8-T15 | [Review comments corrections and approval](P8-T15-comments-corrections-and-approval.md) | implementation_complete |
| P9-T01 | [EPUB 2.0.1 package profile](P9-T01-legacy-epub201-package.md) | verification_partial |
| P9-T02 | [EPUB 3.0 to 3.3 package profiles](P9-T02-epub3-baseline-and-profile-gates.md) | implementation_complete |
| P9-T03 | [EPUB 3.4 candidate profile](P9-T03-candidate-specification-gate.md) | implementation_complete |
| P9-T04 | [OCF ZIP container generation](P9-T04-deterministic-ocf-archive.md) | implementation_complete |
| P9-T05 | [mimetype and container.xml generation](P9-T05-mimetype-container-and-rootfile.md) | verification_partial |
| P9-T06 | [OPF package document generation](P9-T06-opf-metadata-manifest-and-spine.md) | implementation_complete |
| P9-T07 | [Manifest and resource declarations](P9-T07-resource-manifest-and-orphans.md) | implementation_complete |
| P9-T08 | [Spine and reading order](P9-T08-approved-spine-reading-order.md) | implementation_complete |
| P9-T09 | [EPUB 3 XHTML navigation document](P9-T09-accessible-epub3-navigation.md) | verification_partial |
| P9-T10 | [EPUB 2 NCX and legacy guide](P9-T10-ncx-and-legacy-guide.md) | verification_partial |
| P9-T11 | [Landmarks page lists structural semantics](P9-T11-page-labels-and-structural-semantics.md) | implementation_complete |
| P9-T12 | [XHTML CSS SVG and media assembly](P9-T12-sanitized-publication-assembly.md) | implementation_complete |
| P9-T13 | [Resource fallbacks and dependencies](P9-T13-core-fallback-dependency-graph.md) | implementation_complete |
| P9-T14 | [Identifiers filenames paths and references](P9-T14-stable-identifiers-and-safe-paths.md) | implementation_complete |
| P9-T15 | [Deterministic package build and conformance smoke test](P9-T15-durable-build-and-real-conformance.md) | implementation_complete |

## Reuse and contracts

The existing EPUB source-review panel opens `EpubSemanticEditor`; the existing `inputs` endpoint adds mutually exclusive `editor=<requestId>&chapter=<id>` and `builds=1` queries. PATCH adds typed semantic edits, audited restore and build requests. Existing authentication, same-origin checks, private no-store responses, rate/body limits and project permissions remain authoritative. No duplicate source store, generic task queue or publishing navigation tree is created.

`semantic-book.ts` defines version `2026.12.02.1`: ≤300 chapters, 20,000 nodes, depth 80, 2,000 assets, 500 comments, 2,000 navigation entries and 6 MiB canonical JSON. IDs are stable hashes of source name plus source node ID. Chapters/blocks/inline marks, current reference ownership, original locator/hash/notation, assets/rights, metadata/style and accountable edits round-trip. Unknown structures and unsupported assets remain review blockers. Table repairs and math review are explicit; scientific accuracy is not inferred from XML validity.

Edits are append-only `conversion_input_reviews` versions with expected project revision, review version and SHA. Restore creates a new audited version and cannot cross source-correction baselines; prior assets/history remain. Concurrent/stale edits are rejected. Comments/resolutions retain actor/reason and blocking status. Approval is bound to the exact issue-free book hash and invalidated by any edit/restore. Automatically derived TOC follows heading edits/reorder; customized entries remain editorial choices. Source bytes are never overwritten.

The iframe uses an empty sandbox, restrictive CSP, escaped/generated XHTML and bounded PNG thumbnails from current private clean assets. Raw source XHTML/CSS/scripts are never executable editor input. Typed editing occurs beside visual/source inspection; this is not an unrestricted HTML/contentEditable editor. Narrow reflow preview is an approximation; fixed-layout/full font/media features remain gated.

## Actual package builder and durable work

Installed builder profiles are reviewed reflowable 3.3 and controlled legacy 2.0.1. Historical 3.0/3.0.1/3.1/3.2, 3.4 candidate, fixed/mixed/roll, scripted content, external fonts, audio/video/overlays and complex unsupported source objects are explicit gates. Shared image fallbacks must reach a current inspected core PNG/JPEG/SVG with human rights/alternative review. Non-core scientific/math fallbacks require human-reviewed readable content. Raster bytes are independently decoded/encoded; SVG passes the existing static subset inspector. Original hashes/provenance remain separate from generated derivatives.

The deterministic writer uses canonical ASCII hash paths, fixed ZIP timestamps/order, first exact stored mimetype, no extras/descriptors/symlinks, CRC/deflate, namespace-correct container/OPF/XHTML/nav or NCX, manifest/spine and resource hashes. Final safe ZIP inspection and EPUBCheck catch structural failures. Legacy structural/math losses require the existing saved `legacy-loss` acknowledgement and readable fallback. No downgrade silently grants modern reader features. Single rendition only; unsupported multiple-rootfile designs remain gated.

New additive `conversion_epub_builds` (migration `database/migrations/2026-12-02-epub-phases08-09-builds.sql`) binds tenant/project/revision, nonce, exact input/model/plan/guideline SHA, job/output and result SHA. The shared queue payload is only `{buildId}`. Current active requester/owner/authority, source security, held project, model approval, source-review completion, optional approved client rules and worker lease are checked before and after build/validation. A changed context prevents output persistence. Replays verify saved artifact checksum/bytes/security and cannot create a second output. Current tenant storage quota includes reserved intake sessions under the existing tenant sentinel lock.

Actual output bytes, version lineage, EPUBCheck diagnostics and event share a transaction. Output starts **security pending**; a validator pass does not create a malware verdict, independent editorial/quality approval, delivery receipt, invoice or public URL. Failed/unavailable validation produces `built_with_qa_gates`, never an invented pass. `conversionEngine:false` continues to describe the full automatic source-to-delivery pipeline; the newly installed approved-model package builder is reported separately.

## Version and deployment evidence

The stable baseline is [EPUB 3.3 Recommendation](https://www.w3.org/TR/2026/REC-epub-33-20260113/). [EPUB 3.4](https://www.w3.org/TR/2026/CRD-epub-34-20261201/) remains a Candidate Recommendation Draft dated 1 December 2026; it is not advertised as a final Recommendation or an installed output profile. These primary specifications were checked on 2026-12-02.

Actual validation uses [EPUBCheck 5.3.0](https://github.com/w3c/epubcheck/releases/tag/v5.3.0), the 3.3 conformance baseline, for both supported versions. The newer 5.4.0 targets the 3.4 draft and is not relabeled as 3.3 proof. Runtime configuration is described in [EPUBCheck deployment](epubcheck-deployment.md). Local Java 17 and official tool files were used outside Git; hosting installation/configuration was not performed. Missing/unverified deployment tools remain unavailable rather than pass. No live migration or production environment setting was applied.

## Executed checks

- Full regression: **1,876 passed, 0 failed, 8 opt-in skipped, 196 passing files/5 skipped (201 total)**. The four newly skipped cases are the explicitly opt-in Java conformance harness below; the earlier four unrelated opt-in skips remain.
- Real Java EPUBCheck 5.3.0: **4/4 passed** separately. Simple 2.0.1/3.3 output passes and deliberately broken OPF/spine output fails. Complex two-chapter 2.0.1/3.3 output includes merged header associations, table description, notes/backlinks, approved math with legacy fallback, shared PNG fallback, page/landmark targets, RTL and nonlinear supplementary spine. Both complex profiles pass. Actual fixture hashes and archive inspection are in `package-validation-evidence.json`.
- Pure/domain tests cover source-qualified stable IDs, source round-trip, split/reorder/merge, heading repair, source escaping, unsafe URIs, reference deletion, bounded count-CAS/regex replacement, math sanitization and renewed specialist review, table grid repair, rights/fallback cycles/deduplication and deterministic/malicious ZIPs.
- Actual canvas image decode/re-encode tests exercise same-tenant/project current clean sources, checksum/tamper/access denial and cancellation. No live malware scanner is substituted.
- SQL-model tests execute real saved semantic edits/restore/diff/CAS/hash history and audit rollback. Build tests use the real package builder and controlled SQL/validator transport, covering one nonce/ref-only job, actual artifact bytes, pending security/QA lineage, unavailable validator honesty, source/context/access/lease change and rollback. These are not live database load tests.
- React server-render tests cover labelled source controls, sandbox/CSP/escaped content, readonly owners, access-error suppression and disabled unapproved build. Actual local browser fixture verifies source-block selection, draft retention after synthetic 409, exact submitted revision/version/hash/target, concurrent project stale-save disabling, narrow preview and exposed heading/table-header/MathML/image alternatives. No native AT certification is claimed.
- Production webpack build, TypeScript, all 266 static pages, trace collection and standalone asset preparation passed. Local runtime Node 24.22.1; hosting Node 22 was not executed locally. Existing standalone XSD pass/fail smoke is checked before push.

## Remaining acceptance and totals

P8-T11 needs equation/symbol fidelity in an actual target EPUB reader. P9-T01/T05/T10 need reference-reader opening and legacy navigation. P9-T09 needs native screen-reader navigation in a reading system. These five remain `verification_partial`. Existing P2-T15, P4-T15, P7-T02 and P7-T12 are not silently upgraded: native AT, end-to-end no-guideline conversion, full automatic workflow and amended-output/billing acceptance are separate outstanding checks.

Totals: **126 complete (15 specification + 111 implementation), 9 verification partial, 165 pending**. All 30 tasks have implementation/evidence in this delivery, but five are not counted as fully accepted. Original 300 IDs, order, titles, prompts and source DOCX SHA remain unchanged. Next original task is P10-T01 (global 136).
