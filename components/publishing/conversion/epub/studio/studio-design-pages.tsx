"use client"
import { useMemo, useState } from "react"
import { ChevronDown, ChevronRight, FileImage, FileType2, GripVertical, ImageIcon, Music, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { EpubWorkbench } from "../epub-workbench"
import { EpubRequirements } from "../epub-requirements"
import { useStudio } from "./studio-shell"
import { studioHref } from "./studio-nav-config"
import {
  CapabilityNotice,
  EmptyPanel,
  ErrorPanel,
  Field,
  Panel,
  PanelSkeleton,
  Segmented,
  SelectProjectPrompt,
  StatusPill,
  StudioPageHeader,
} from "./studio-ui"
import { formatBytes } from "./use-studio-data"

function useProjectGate(label: string) {
  const s = useStudio()
  if (!s.projectId) return { gate: <SelectProjectPrompt toolLabel={label} href={studioHref("workspace")} />, s }
  if (s.detailError) return { gate: <ErrorPanel message={s.detailError.message} onRetry={s.refreshDetail} />, s }
  if (s.detailLoading || !s.detail) return { gate: <PanelSkeleton rows={5} />, s }
  return { gate: null, s }
}

function SavedSettingsEditor({ actorScope }: { actorScope: string }) {
  return (
    <Panel title="Saved project settings" description="Changes here are validated and saved to the project revision." bodyClassName="p-0">
      <EpubWorkbench key={actorScope} actorScope={actorScope} compact initialPanel="settings" />
    </Panel>
  )
}

type PreviewTheme = "paper" | "sepia" | "night"
const THEMES: Record<PreviewTheme, { bg: string; fg: string; label: string }> = {
  paper: { bg: "var(--paper)", fg: "var(--paper-ink)", label: "Paper" },
  sepia: { bg: "#F3EAD7", fg: "#3B2F1E", label: "Sepia" },
  night: { bg: "#14181F", fg: "#D9DEE7", label: "Night" },
}

function BookPage({
  title,
  fontSize,
  lineHeight,
  margin,
  theme,
  serif,
  css,
}: {
  title: string
  fontSize: number
  lineHeight: number
  margin: number
  theme: PreviewTheme
  serif: boolean
  css?: string
}) {
  const t = THEMES[theme]
  return (
    <div className="mx-auto w-full max-w-md overflow-hidden rounded-lg border border-border shadow-sm" style={{ background: t.bg, color: t.fg }}>
      {css && <style>{scopeCss(css)}</style>}
      <article
        className={cn("epub-preview-scope flex aspect-[3/4] flex-col gap-3 overflow-hidden", serif ? "font-serif" : "font-sans")}
        style={{ padding: `${margin}px`, fontSize: `${fontSize}px`, lineHeight }}
      >
        <p className="text-[0.7em] tracking-widest uppercase opacity-60">Chapter One</p>
        <h2 className="text-[1.6em] leading-tight font-semibold text-balance">{title}</h2>
        <p>
          The manuscript arrived on a Tuesday, wrapped in brown paper and tied with string, as though its author distrusted
          anything faster than the post. Inside were four hundred pages, a handful of photographs, and a note.
        </p>
        <p>
          It is the shape of a book that readers remember long after the words have faded: the rhythm of a paragraph, the
          breath between lines, the quiet margin at the edge of the page.
        </p>
      </article>
    </div>
  )
}

function scopeCss(css: string) {
  return css
    .replace(/<\/?style[^>]*>/gi, "")
    .replace(/(^|})\s*([^{}@]+)\{/g, (_m, brace, sel) => `${brace} ${sel.split(",").map((s: string) => `.epub-preview-scope ${s.trim()}`).join(", ")} {`)
}

export function StudioLayoutSettings() {
  const { gate, s } = useProjectGate("Layout Settings")
  const [fontSize, setFontSize] = useState(17)
  const [lineHeight, setLineHeight] = useState(1.55)
  const [margin, setMargin] = useState(32)
  const [theme, setTheme] = useState<PreviewTheme>("paper")
  const [serif, setSerif] = useState(true)
  return (
    <>
      <StudioPageHeader eyebrow="Design & Editing" title="Layout settings" description="Set reflow, typography and page behaviour for this EPUB, and see how a chapter opening reads." />
      {gate ?? (
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_26rem]">
          <div className="flex min-w-0 flex-col gap-6">
            <SavedSettingsEditor actorScope={s.actorScope} />
            <details className="rounded-xl border border-border bg-card p-4">
              <summary className="cursor-pointer text-sm font-medium">Profile requirements and limitations</summary>
              <div className="pt-3">
                <EpubRequirements page="layout-settings" />
              </div>
            </details>
          </div>
          <div className="flex flex-col gap-4 xl:sticky xl:top-20 xl:self-start">
            <Panel title="Typography preview" description="Preview controls only — they do not change the saved package.">
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Segmented label="Reading theme" value={theme} onChange={setTheme} options={(Object.keys(THEMES) as PreviewTheme[]).map((k) => ({ value: k, label: THEMES[k].label }))} />
                  <Segmented label="Typeface" value={serif ? "serif" : "sans"} onChange={(v) => setSerif(v === "serif")} options={[{ value: "serif", label: "Serif" }, { value: "sans", label: "Sans" }]} />
                </div>
                <Range label="Font size" value={fontSize} min={13} max={24} step={1} unit="px" onChange={setFontSize} />
                <Range label="Line height" value={lineHeight} min={1.2} max={2} step={0.05} onChange={setLineHeight} />
                <Range label="Margins" value={margin} min={12} max={64} step={2} unit="px" onChange={setMargin} />
                <BookPage title={s.activeProject?.title ?? "Untitled"} fontSize={fontSize} lineHeight={lineHeight} margin={margin} theme={theme} serif={serif} />
              </div>
            </Panel>
          </div>
        </div>
      )}
    </>
  )
}

function Range({ label, value, min, max, step, unit = "", onChange }: { label: string; value: number; min: number; max: number; step: number; unit?: string; onChange: (v: number) => void }) {
  const id = `range-${label.replace(/\s+/g, "-").toLowerCase()}`
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between text-xs">
        <label htmlFor={id} className="font-medium text-foreground">
          {label}
        </label>
        <span className="tabular-nums text-muted-foreground">
          {value}
          {unit}
        </span>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="accent-primary" />
    </div>
  )
}

type TocNode = { id: string; title: string; level: number }

function headingsFrom(detail: any): TocNode[] {
  const fromPlan = detail?.project?.plan?.configuration?.toc ?? detail?.project?.plan?.toc
  const list: any[] = Array.isArray(fromPlan) ? fromPlan : []
  return list
    .map((n, i) => ({ id: String(n.id ?? i), title: String(n.title ?? n.label ?? `Section ${i + 1}`).slice(0, 200), level: Math.min(Math.max(Number(n.level ?? 1), 1), 3) }))
    .slice(0, 200)
}

export function StudioTocEditor() {
  const { gate, s } = useProjectGate("TOC Editor")
  const initial = useMemo(() => headingsFrom(s.detail), [s.detail])
  const [nodes, setNodes] = useState<TocNode[] | null>(null)
  const [drag, setDrag] = useState<number | null>(null)
  const list = nodes ?? initial
  const update = (fn: (l: TocNode[]) => TocNode[]) => setNodes(fn([...list]))
  const move = (from: number, to: number) =>
    update((l) => {
      const [it] = l.splice(from, 1)
      l.splice(to, 0, it)
      return l
    })
  return (
    <>
      <StudioPageHeader
        eyebrow="Design & Editing"
        title="Table of contents"
        description="Arrange the navigation document readers see. Drag to reorder, indent to nest."
        actions={
          !gate && (
            <Button size="sm" variant="outline" onClick={() => update((l) => [...l, { id: crypto.randomUUID(), title: "New section", level: 1 }])}>
              <Plus aria-hidden /> Add entry
            </Button>
          )
        }
      />
      {gate ?? (
        <>
          <CapabilityNotice title="Draft outline">
            The package TOC is generated from document headings during conversion. Edits here shape the outline for review
            but are not yet written back to the package.
          </CapabilityNotice>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
            <Panel title="Outline" description={`${list.length} entries`} bodyClassName="p-2">
              {list.length === 0 ? (
                <EmptyPanel title="No headings detected yet" description="Headings appear after the manuscript is converted. Add entries manually to plan the outline." />
              ) : (
                <ul className="flex flex-col gap-1">
                  {list.map((n, i) => (
                    <li
                      key={n.id}
                      draggable
                      onDragStart={() => setDrag(i)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => drag !== null && drag !== i && move(drag, i)}
                      className={cn("group flex items-center gap-2 rounded-md border border-transparent px-2 py-1.5 hover:border-border hover:bg-muted", drag === i && "opacity-50")}
                      style={{ paddingLeft: `${(n.level - 1) * 1.5 + 0.5}rem` }}
                    >
                      <GripVertical className="size-4 shrink-0 cursor-grab text-muted-foreground" aria-hidden />
                      <Input
                        value={n.title}
                        onChange={(e) => update((l) => ((l[i] = { ...n, title: e.target.value }), l))}
                        aria-label={`Entry ${i + 1} title`}
                        className="h-8 flex-1 border-transparent bg-transparent shadow-none focus-visible:border-input"
                      />
                      <div className="flex items-center gap-0.5 opacity-100 sm:opacity-0 sm:group-focus-within:opacity-100 sm:group-hover:opacity-100">
                        <Button size="icon" variant="ghost" className="size-8" aria-label="Outdent" disabled={n.level === 1} onClick={() => update((l) => ((l[i] = { ...n, level: n.level - 1 }), l))}>
                          <ChevronRight className="size-4 rotate-180" aria-hidden />
                        </Button>
                        <Button size="icon" variant="ghost" className="size-8" aria-label="Indent" disabled={n.level === 3} onClick={() => update((l) => ((l[i] = { ...n, level: n.level + 1 }), l))}>
                          <ChevronRight className="size-4" aria-hidden />
                        </Button>
                        <Button size="icon" variant="ghost" className="size-8" aria-label="Move up" disabled={i === 0} onClick={() => move(i, i - 1)}>
                          <ChevronDown className="size-4 rotate-180" aria-hidden />
                        </Button>
                        <Button size="icon" variant="ghost" className="size-8" aria-label="Move down" disabled={i === list.length - 1} onClick={() => move(i, i + 1)}>
                          <ChevronDown className="size-4" aria-hidden />
                        </Button>
                        <Button size="icon" variant="ghost" className="size-8 text-destructive" aria-label="Remove entry" onClick={() => update((l) => l.filter((_, j) => j !== i))}>
                          <Trash2 className="size-4" aria-hidden />
                        </Button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </Panel>
            <Panel title="Reader view" description="How the navigation reads in an e-reader.">
              <nav aria-label="Preview of table of contents" className="font-serif">
                <ol className="flex flex-col gap-1.5 text-sm">
                  {list.map((n) => (
                    <li key={n.id} style={{ paddingLeft: `${(n.level - 1) * 1}rem` }} className={cn(n.level === 1 ? "font-semibold text-foreground" : "text-muted-foreground")}>
                      {n.title || "Untitled"}
                    </li>
                  ))}
                </ol>
              </nav>
            </Panel>
          </div>
        </>
      )}
    </>
  )
}

const CSS_PRESETS: Record<string, string> = {
  "Literary fiction": `body { font-family: Georgia, serif; }\np { text-indent: 1.5em; margin: 0; }\nh2 { text-align: center; letter-spacing: 0.02em; }`,
  "Non-fiction": `body { font-family: system-ui, sans-serif; }\np { margin: 0 0 0.8em; }\nh2 { border-bottom: 1px solid currentColor; padding-bottom: 0.2em; }`,
  "Children's": `body { font-family: system-ui, sans-serif; }\np { font-size: 1.2em; line-height: 1.8; }\nh2 { color: #23467B; }`,
}

export function StudioCssProfiles() {
  const { activeProject } = useStudio()
  const names = Object.keys(CSS_PRESETS)
  const [active, setActive] = useState(names[0])
  const [drafts, setDrafts] = useState<Record<string, string>>(CSS_PRESETS)
  const css = drafts[active]
  const lines = css.split("\n").length
  return (
    <>
      <StudioPageHeader eyebrow="Design & Editing" title="CSS profiles" description="Write and compare reading stylesheets with an instant, sandboxed preview." />
      <CapabilityNotice title="Preview workspace">
        Stylesheets here are previewed in your browser only. Profile CSS applied to packages is managed by the conversion
        profile in Layout Settings.
      </CapabilityNotice>
      <div className="grid gap-6 xl:grid-cols-[14rem_minmax(0,1fr)_24rem]">
        <Panel title="Profiles" bodyClassName="p-2">
          <ul className="flex flex-col gap-0.5">
            {names.map((n) => (
              <li key={n}>
                <button
                  onClick={() => setActive(n)}
                  aria-current={n === active ? "true" : undefined}
                  className={cn("flex min-h-9 w-full items-center gap-2 rounded-md px-2 text-left text-sm", n === active ? "bg-accent font-medium text-primary" : "hover:bg-muted")}
                >
                  <FileType2 className="size-4" aria-hidden />
                  <span className="flex-1 truncate">{n}</span>
                  {drafts[n] !== CSS_PRESETS[n] && <span className="size-1.5 rounded-full bg-gold" aria-label="Edited" />}
                </button>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel
          title={`${active}.css`}
          actions={
            <Button size="sm" variant="ghost" disabled={css === CSS_PRESETS[active]} onClick={() => setDrafts((d) => ({ ...d, [active]: CSS_PRESETS[active] }))}>
              Reset
            </Button>
          }
          bodyClassName="p-0"
        >
          <div className="flex min-h-80 font-mono text-[13px] leading-6">
            <div aria-hidden className="select-none border-r border-border bg-muted px-3 py-3 text-right text-muted-foreground tabular-nums">
              {Array.from({ length: lines }).map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            <Textarea
              value={css}
              onChange={(e) => setDrafts((d) => ({ ...d, [active]: e.target.value }))}
              spellCheck={false}
              aria-label={`${active} stylesheet`}
              className="min-h-80 flex-1 resize-none rounded-none border-0 bg-transparent px-3 py-3 font-mono text-[13px] leading-6 shadow-none focus-visible:ring-0"
            />
          </div>
        </Panel>
        <Panel title="Live preview">
          <BookPage title={activeProject?.title ?? "A Sample Chapter"} fontSize={16} lineHeight={1.55} margin={28} theme="paper" serif css={css} />
        </Panel>
      </div>
    </>
  )
}

function assetKind(a: any): "image" | "font" | "audio" | "document" {
  const t = `${a.mime ?? a.media_type ?? a.content_type ?? ""} ${a.name ?? ""}`.toLowerCase()
  if (/image|\.(png|jpe?g|gif|svg|webp)/.test(t)) return "image"
  if (/font|\.(otf|ttf|woff2?)/.test(t)) return "font"
  if (/audio|\.(mp3|m4a|wav|ogg)/.test(t)) return "audio"
  return "document"
}

export function StudioMediaManager() {
  const { gate, s } = useProjectGate("Media Manager")
  const [kind, setKind] = useState<"all" | "image" | "font" | "audio" | "document">("all")
  const [view, setView] = useState<"grid" | "list">("grid")
  const assets: any[] = s.detail?.assets ?? []
  const shown = assets.filter((a) => kind === "all" || assetKind(a) === kind)
  const Icon = { image: ImageIcon, font: FileType2, audio: Music, document: FileImage }
  return (
    <>
      <StudioPageHeader eyebrow="Design & Editing" title="Media manager" description="Every file attached to this project, with inspection results and duplicate detection." />
      {gate ?? (
        <Panel
          title="Assets"
          description={`${assets.length} files`}
          actions={
            <>
              <Segmented
                label="Asset type"
                value={kind}
                onChange={setKind}
                options={[
                  { value: "all", label: "All" },
                  { value: "image", label: "Images" },
                  { value: "font", label: "Fonts" },
                  { value: "audio", label: "Audio" },
                  { value: "document", label: "Documents" },
                ]}
              />
              <Segmented label="View" value={view} onChange={setView} options={[{ value: "grid", label: "Grid" }, { value: "list", label: "List" }]} />
            </>
          }
        >
          {shown.length === 0 ? (
            <EmptyPanel icon={ImageIcon} title="No files of this type" description="Upload source files in the Workspace. Images, fonts and audio extracted during conversion appear here." />
          ) : (
            <ul className={cn(view === "grid" ? "grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5" : "flex flex-col divide-y divide-border")}>
              {shown.map((a, i) => {
                const k = assetKind(a)
                const I = Icon[k]
                return (
                  <li key={a.id ?? a.ordinal ?? i} className={cn(view === "grid" ? "flex flex-col gap-2 rounded-lg border border-border p-3" : "flex items-center gap-3 py-2.5")}>
                    <span className={cn("flex items-center justify-center rounded-md bg-muted text-muted-foreground", view === "grid" ? "aspect-[4/3] w-full" : "size-10")}>
                      <I className={view === "grid" ? "size-7" : "size-5"} aria-hidden />
                    </span>
                    <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <p className="truncate text-sm font-medium text-foreground" title={a.name}>
                        {a.name ?? `File ${i + 1}`}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {k} · {formatBytes(a.size ?? a.byte_size ?? a.bytes)}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {a.purpose && <StatusPill>{String(a.purpose)}</StatusPill>}
                      {a.duplicateOfOrdinal != null && <StatusPill tone="warning">Duplicate</StatusPill>}
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </Panel>
      )}
    </>
  )
}

export function StudioMetadata() {
  const { gate, s } = useProjectGate("Metadata")
  const plan = s.detail?.project?.plan ?? {}
  const meta = plan.metadata ?? plan.configuration?.metadata ?? {}
  const rows: [string, unknown][] = [
    ["Title", meta.title ?? s.activeProject?.title],
    ["Creator", meta.creator ?? meta.author],
    ["Language", meta.language],
    ["Identifier", meta.identifier ?? meta.isbn],
    ["Publisher", meta.publisher],
    ["Accessibility summary", meta.accessibilitySummary],
  ]
  const missing = rows.filter(([, v]) => !v).length
  return (
    <>
      <StudioPageHeader eyebrow="Design & Editing" title="Metadata" description="Package metadata retailers and assistive technology read: identity, contributors and accessibility conformance." />
      {gate ?? (
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
          <SavedSettingsEditor actorScope={s.actorScope} />
          <Panel title="Package summary" description={missing ? `${missing} recommended fields empty` : "All recommended fields present"}>
            <dl className="flex flex-col divide-y divide-border">
              {rows.map(([k, v]) => (
                <div key={k} className="flex flex-col gap-0.5 py-2.5">
                  <dt className="text-xs text-muted-foreground">{k}</dt>
                  <dd className={cn("text-sm break-words", v ? "text-foreground" : "text-warning")}>{v ? String(v) : "Not set"}</dd>
                </div>
              ))}
            </dl>
          </Panel>
        </div>
      )}
    </>
  )
}

export { useProjectGate, Field }
