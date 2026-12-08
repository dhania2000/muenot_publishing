"use client"
import { Suspense } from "react"
import { StudioShell } from "./studio-shell"
import { StudioBookOrders, StudioGuidelines, StudioHistory, StudioOverview, StudioWorkspace } from "./studio-project-pages"
import { StudioCssProfiles, StudioLayoutSettings, StudioMediaManager, StudioMetadata, StudioTocEditor } from "./studio-design-pages"
import { StudioAccessibility, StudioExport, StudioReaderPreview, StudioValidation } from "./studio-quality-pages"
import { PanelSkeleton } from "./studio-ui"

const PAGES: Record<string, () => React.ReactNode> = {
  "": StudioOverview,
  workspace: StudioWorkspace,
  "client-book-orders": StudioBookOrders,
  "guideline-library": StudioGuidelines,
  "layout-settings": StudioLayoutSettings,
  "toc-editor": StudioTocEditor,
  "css-profiles": StudioCssProfiles,
  "media-manager": StudioMediaManager,
  metadata: StudioMetadata,
  "accessibility-checks": StudioAccessibility,
  "epub-validation": StudioValidation,
  "reader-preview": StudioReaderPreview,
  "export-and-delivery": StudioExport,
  history: StudioHistory,
}

export function EpubStudio({ slug, actorScope }: { slug: string; actorScope: string }) {
  const Page = PAGES[slug] ?? StudioOverview
  return (
    <Suspense fallback={<div className="p-8"><PanelSkeleton rows={6} /></div>}>
      <StudioShell slug={slug} actorScope={actorScope}>
        <Page />
      </StudioShell>
    </Suspense>
  )
}
