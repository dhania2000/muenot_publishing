/**
 * @file components/publishing/conversion/epub/studio/studio-nav-config.ts
 * @module Publishing › Conversion › EPUB Studio
 * @summary Grouped secondary navigation for the EPUB publishing studio. Pure data so server and client share it.
 */
export type StudioNavItem = { slug: string; label: string; needsProject: boolean; hint: string }
export type StudioNavGroup = { id: string; label: string; items: StudioNavItem[] }

export const STUDIO_NAV: StudioNavGroup[] = [
  {
    id: "projects",
    label: "Projects",
    items: [
      { slug: "", label: "Overview", needsProject: false, hint: "Studio dashboard and recent projects" },
      { slug: "workspace", label: "Workspace", needsProject: false, hint: "Create a new EPUB project" },
      { slug: "client-book-orders", label: "Client Book Orders", needsProject: false, hint: "Order lines per client" },
      { slug: "guideline-library", label: "Guideline Library", needsProject: false, hint: "Reusable client rules" },
    ],
  },
  {
    id: "design",
    label: "Design & Editing",
    items: [
      { slug: "layout-settings", label: "Layout Settings", needsProject: true, hint: "Page, type and flow" },
      { slug: "toc-editor", label: "TOC Editor", needsProject: true, hint: "Navigation structure" },
      { slug: "css-profiles", label: "CSS Profiles", needsProject: false, hint: "Stylesheet studio" },
      { slug: "media-manager", label: "Media Manager", needsProject: true, hint: "Images, fonts and audio" },
      { slug: "metadata", label: "Metadata", needsProject: true, hint: "Package and accessibility metadata" },
    ],
  },
  {
    id: "quality",
    label: "Quality Assurance",
    items: [
      { slug: "accessibility-checks", label: "Accessibility Checks", needsProject: true, hint: "Audit and remediation" },
      { slug: "epub-validation", label: "EPUB Validation", needsProject: true, hint: "EPUBCheck reports" },
      { slug: "reader-preview", label: "Reader Preview", needsProject: true, hint: "Simulated reading devices" },
    ],
  },
  {
    id: "delivery",
    label: "Delivery & Records",
    items: [
      { slug: "export-and-delivery", label: "Export & Delivery", needsProject: true, hint: "Downloads and approvals" },
      { slug: "history", label: "History", needsProject: false, hint: "Activity and versions" },
    ],
  },
]

export const STUDIO_BASE = "/modules/publishing/conversion-name/epub"

export function studioHref(slug: string, projectId?: string | null) {
  const path = slug ? `${STUDIO_BASE}/${slug}` : STUDIO_BASE
  return projectId ? `${path}?project=${encodeURIComponent(projectId)}` : path
}

export function studioItem(slug: string) {
  for (const group of STUDIO_NAV) {
    const item = group.items.find((i) => i.slug === slug)
    if (item) return { group, item }
  }
  return null
}

export const WORKFLOW_STAGES = ["Upload", "Configure", "Convert", "Edit", "Validate", "Preview", "Deliver"] as const
