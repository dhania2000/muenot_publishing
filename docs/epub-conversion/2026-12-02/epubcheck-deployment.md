# Approved-model package validation deployment

The existing background worker handles `epub.package_build`; it requires the additive build table and existing source-review/output/storage tables. The additive migration is `database/migrations/2026-12-02-epub-phases08-09-builds.sql`. No live migration or deployment was performed in this delivery.

Install the official [EPUBCheck 5.3.0 release](https://github.com/w3c/epubcheck/releases/tag/v5.3.0), preserving its adjacent `lib` directory, in an administrator-managed directory with Java 17 available. Set absolute server-side `EPUBCHECK_JAR` and `EPUBCHECK_JAVA` paths. Do not place them in public/client environment settings. The pinned JAR SHA-256 is:

`f7f96617c929371821609b88c8484d6dc9f24fe916499863c46094c5fb778a65`

`EPUBCHECK_DISABLED=1` disables validation; missing paths, wrong hash, process/report limits and unavailable Java return `unavailable`. `EPUB_BUILD_DISABLED=1` disables package requests and worker execution. A failed/unavailable validator cannot authorize output release. Version 5.3.0 is deliberately used for the EPUB 3.3 baseline; 5.4.0 recognition of the 3.4 candidate does not establish 3.3 validation or reference-reader behavior.

The runner launches Java directly without a shell, with a minimal environment, no stdin, 256 MiB heap, 45-second timeout, bounded logs/report and one active local validation. Its private temporary directory is removed after execution; it never fetches resources using application credentials. Output SHA, tool version, findings and failure/unavailable status persist in existing QA/build records. Source access and worker lease are rechecked after execution.

Opt-in verification from the repository root uses the configured absolute tool paths:

```text
npx vitest run test/publishing/epub-package-conformance.test.ts --maxWorkers=1
```

The four cases cover actual supported 2.0.1/3.3 simple packages, intentionally invalid OPF/spine rejection and complex two-chapter packages. Ordinary full-suite runs skip these four when Java/tool paths are absent. Local evidence used Java 17 and Node 24.22.1 on Windows; the hosting Node 22 runtime, database migration and server tool installation remain unverified.

Generated files enter existing private output storage with **scan pending**. Actual malware/security clearance, current output-specific guideline checks, independent QA/editorial decisions, native/reader checks and authorized delivery remain separate gates. A structurally valid EPUB does not imply universal reader support or accessibility certification.
