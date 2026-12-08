"use client"
import Link from "next/link"
import { useMemo, useState } from "react"
import { ArrowRight, BookOpen, ClipboardList, FilePlus2, History, Library, Search, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { EpubPlanner } from "../epub-planner"
import { EpubBookOrders } from "../epub-book-orders"
import { EpubGuidelineLibrary } from "../epub-guideline-library"
import { EpubTimeline } from "../epub-project-panels"
import { useStudio } from "./studio-shell"
import { WORKFLOW_STAGES } from "./studio-nav-config"
import { EmptyPanel, ErrorPanel, Metric, Panel, PanelSkeleton, Segmented, StatusPill, StudioPageHeader } from "./studio-ui"
import { formatDate, formatDateTime, statusLabel, statusTone } from "./use-studio-data"

export function stageIndex(status?: string | null) {
  if (!status) return 0
  if (/deliver|complete/.test(status)) return 6
  if (/approved|review/.test(status)) return 5
  if (/validat|qa/.test(status)) return 4
  if (/progress|process|convert/.test(status)) return 2
  if (/submit|intake|hold/.test(status)) return 1
  return 0
}

export function WorkflowStepper({ current }: { current: number }) {
  return (
    <ol className="flex min-w-0 items-center gap-1 overflow-x-auto pb-1" aria-label="Publishing workflow">
      {WORKFLOW_STAGES.map((stage, i) => {
        const done = i < current
        const active = i === current
        return (
          <li key={stage} className="flex shrink-0 items-center gap-1" aria-current={active ? "step" : undefined}>
            <span
              className={cn(
                "flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium",
                done && "border-primary/20 bg-accent text-primary",
                active && "border-primary bg-primary text-primary-foreground",
                !done && !active && "border-border bg-card text-muted-foreground",
              )}
            >
              <span className="tabular-nums">{i + 1}</span>
              {stage}
            </span>
            {i < WORKFLOW_STAGES.length - 1 && <span aria-hidden className={cn("h-px w-4", done ? "bg-primary" : "bg-border")} />}
          </li>
        )
      })}
    </ol>
  )
}

export function StudioOverview() {
  const { projects, projectsLoading, projectsError, activeProject, selectProject, href } = useStudio()
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState<"all" | "active" | "review" | "delivered">("all")

  const counts = useMemo(() => {
    const c = { active: 0, review: 0, hold: 0, delivered: 0 }
    for (const p of projects) {
      const t = statusTone(p.status)
      if (/hold/.test(p.status)) c.hold++
      else if (t === "success") c.delivered++
      else if (t === "warning") c.review++
      else c.active++
    }
    return c
  }, [projects])

  const visible = projects
    .filter((p) => p.title.toLowerCase().includes(query.trim().toLowerCase()))
    .filter((p) => {
      const t = statusTone(p.status)
      if (filter === "delivered") return t === "success"
      if (filter === "review") return t === "warning"
      if (filter === "active") return t !== "success"
      return true
    })

  return (
    <>
      <StudioPageHeader
        eyebrow="EPUB Studio"
        title="Publishing overview"
        description="Every EPUB project you can access, where each one sits in the workflow, and the next tool to open."
        actions={
          <Button asChild>
            <Link href={href("workspace")}>
              <FilePlus2 aria-hidden /> New project
            </Link>
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Metric label="In production" value={projectsLoading ? "—" : counts.active} hint="Drafts, intake and conversion" />
        <Metric label="Awaiting review" value={projectsLoading ? "—" : counts.review} tone={counts.review ? "warning" : undefined} hint="Needs an approval decision" />
        <Metric label="On hold" value={projectsLoading ? "—" : counts.hold} tone={counts.hold ? "danger" : undefined} hint="Blocked until resolved" />
        <Metric label="Delivered" value={projectsLoading ? "—" : counts.delivered} tone={counts.delivered ? "success" : undefined} hint="Packages released" />
      </div>

      {activeProject && (
        <Panel
          title={activeProject.title}
          description={`Revision ${activeProject.revision} · created ${formatDate(activeProject.createdAt)}`}
          actions={<StatusPill tone={statusTone(activeProject.status)}>{statusLabel(activeProject.status)}</StatusPill>}
        >
          <div className="flex flex-col gap-4">
            <WorkflowStepper current={stageIndex(activeProject.status)} />
            {activeProject.holdReason && <ErrorPanel message={`On hold: ${activeProject.holdReason}`} />}
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              <QuickLink href={href("layout-settings")} icon={BookOpen} label="Layout settings" />
              <QuickLink href={href("accessibility-checks")} icon={ShieldCheck} label="Accessibility checks" />
              <QuickLink href={href("reader-preview")} icon={Library} label="Reader preview" />
              <QuickLink href={href("export-and-delivery")} icon={ClipboardList} label="Export & delivery" />
            </div>
          </div>
        </Panel>
      )}

      <Panel
        title="Projects"
        description="Select a project to make it the working context for every tool."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Segmented
              label="Filter projects"
              value={filter}
              onChange={setFilter}
              options={[
                { value: "all", label: "All" },
                { value: "active", label: "Open" },
                { value: "review", label: "Review" },
                { value: "delivered", label: "Delivered" },
              ]}
            />
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search titles" aria-label="Search projects" className="h-9 w-48 pl-8" />
            </div>
          </div>
        }
        bodyClassName="p-0"
      >
        {projectsError ? (
          <div className="p-4">
            <ErrorPanel message={projectsError.message} />
          </div>
        ) : projectsLoading ? (
          <div className="p-4">
            <PanelSkeleton />
          </div>
        ) : visible.length === 0 ? (
          <div className="p-4">
            <EmptyPanel
              icon={BookOpen}
              title={projects.length ? "No projects match these filters" : "No EPUB projects yet"}
              description={projects.length ? "Clear the search or change the filter to see more projects." : "Upload a manuscript in the Workspace to start your first EPUB project."}
              action={
                !projects.length && (
                  <Button asChild size="sm">
                    <Link href={href("workspace")}>Open workspace</Link>
                  </Button>
                )
              }
            />
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {visible.map((p) => {
              const selected = activeProject?.id === p.id
              return (
                <li key={p.id} className={cn("flex flex-wrap items-center gap-3 px-4 py-3", selected && "bg-accent/60")}>
                  <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <p className="truncate text-sm font-medium text-foreground">{p.title}</p>
                    <p className="text-xs text-muted-foreground">
                      Revision {p.revision} · {formatDate(p.createdAt)}
                    </p>
                  </div>
                  <span className="hidden text-xs text-muted-foreground md:block">{WORKFLOW_STAGES[stageIndex(p.status)]}</span>
                  <StatusPill tone={statusTone(p.status)}>{statusLabel(p.status)}</StatusPill>
                  <Button size="sm" variant={selected ? "secondary" : "outline"} onClick={() => selectProject(p.id)} aria-pressed={selected}>
                    {selected ? "Selected" : "Open"}
                  </Button>
                </li>
              )
            })}
          </ul>
        )}
      </Panel>
    </>
  )
}

function QuickLink({ href, icon: Icon, label }: { href: string; icon: typeof BookOpen; label: string }) {
  return (
    <Link href={href} className="group flex min-h-11 items-center gap-2.5 rounded-lg border border-border bg-background px-3 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-accent">
      <Icon className="size-4 text-primary" aria-hidden />
      <span className="flex-1">{label}</span>
      <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden />
    </Link>
  )
}

export function StudioWorkspace() {
  const { actorScope, href } = useStudio()
  return (
    <>
      <StudioPageHeader
        eyebrow="Projects"
        title="New EPUB project"
        description="Upload the manuscript and assets, choose the output profile, then submit. Saved drafts reopen here automatically."
        actions={
          <Button asChild variant="outline">
            <Link href={href("history")}>
              <History aria-hidden /> Saved projects
            </Link>
          </Button>
        }
      />
      <WorkflowStepper current={0} />
      <EpubPlanner key={actorScope} draftScope={actorScope} />
    </>
  )
}

export function StudioHistory() {
  const { projectId, detail, detailLoading, detailError, refreshDetail, projects, selectProject } = useStudio()
  const events: any[] = detail?.events ?? []
  return (
    <>
      <StudioPageHeader eyebrow="Delivery & Records" title="History" description="Every recorded change, decision and delivery for the selected project, newest first." />
      {!projectId ? (
        <Panel title="Choose a project" description="History is recorded per project.">
          {projects.length ? (
            <ul className="flex flex-col gap-2">
              {projects.slice(0, 10).map((p) => (
                <li key={p.id}>
                  <button onClick={() => selectProject(p.id)} className="flex w-full items-center gap-3 rounded-lg border border-border px-3 py-2.5 text-left hover:bg-muted">
                    <span className="flex-1 truncate text-sm font-medium">{p.title}</span>
                    <StatusPill tone={statusTone(p.status)}>{statusLabel(p.status)}</StatusPill>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyPanel title="No projects yet" description="History appears once a project has been created." />
          )}
        </Panel>
      ) : detailError ? (
        <ErrorPanel message={detailError.message} onRetry={refreshDetail} />
      ) : detailLoading || !detail ? (
        <PanelSkeleton rows={6} />
      ) : (
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
          <Panel title="Project timeline">
            <EpubTimeline data={detail} />
          </Panel>
          <Panel title="Recent activity" description={`${events.length} recorded events`}>
            {events.length === 0 ? (
              <p className="text-sm text-muted-foreground">No activity has been recorded yet.</p>
            ) : (
              <ol className="flex flex-col gap-3 border-l border-border pl-4">
                {events.slice(0, 15).map((e, i) => (
                  <li key={e.id ?? i} className="relative flex flex-col gap-0.5">
                    <span aria-hidden className="absolute top-1.5 -left-[1.3rem] size-2 rounded-full bg-primary" />
                    <span className="text-sm font-medium text-foreground">{String(e.type ?? e.action ?? e.kind ?? "Event").replaceAll("_", " ").replaceAll(".", " · ")}</span>
                    <span className="text-xs text-muted-foreground">{formatDateTime(e.created_at ?? e.createdAt)}</span>
                  </li>
                ))}
              </ol>
            )}
          </Panel>
        </div>
      )}
    </>
  )
}

export function StudioBookOrders() {
  const { actorScope, projects } = useStudio()
  return (
    <>
      <StudioPageHeader eyebrow="Projects" title="Client book orders" description="Track each client order line against the EPUB projects that fulfil it." />
      <EpubBookOrders key={actorScope} actorScope={actorScope} books={projects.map((p) => ({ id: p.id, title: p.title }))} onDirtyChange={() => {}} />
    </>
  )
}

export function StudioGuidelines() {
  const { actorScope } = useStudio()
  return (
    <>
      <StudioPageHeader eyebrow="Projects" title="Guideline library" description="Reusable client publishing rules applied to new projects and checked during QA." />
      <EpubGuidelineLibrary key={actorScope} actorScope={actorScope} />
    </>
  )
}
