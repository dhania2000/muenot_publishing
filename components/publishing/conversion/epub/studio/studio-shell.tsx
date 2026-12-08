"use client"
/**
 * @file components/publishing/conversion/epub/studio/studio-shell.tsx
 * @module Publishing › Conversion › EPUB Studio
 * @summary Shared studio frame: grouped secondary navigation, persistent project switcher and theme toggle.
 * The active project lives in the `?project=` URL param so every tool link and refresh keeps the same context.
 */
import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import { BookOpen, Check, ChevronDown, Lock, Menu, Moon, Plus, Search, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { STUDIO_NAV, studioHref, studioItem } from "./studio-nav-config"
import {
  type StudioFetchError,
  type StudioProjectSummary,
  statusLabel,
  statusTone,
  useStudioProject,
  useStudioProjects,
} from "./use-studio-data"
import { StatusPill } from "./studio-ui"

type StudioContextValue = {
  actorScope: string
  projectId: string | null
  selectProject: (id: string | null) => void
  projects: StudioProjectSummary[]
  projectsLoading: boolean
  projectsError?: StudioFetchError
  activeProject: StudioProjectSummary | null
  detail: any
  detailLoading: boolean
  detailError?: StudioFetchError
  refreshDetail: () => void
  href: (slug: string) => string
}

const StudioContext = createContext<StudioContextValue | null>(null)

export function useStudio() {
  const ctx = useContext(StudioContext)
  if (!ctx) throw new Error("useStudio must be used inside <StudioShell>")
  return ctx
}

const lastProjectKey = (scope: string) => `epub-studio:last-project:${scope}`
const themeKey = "epub-studio:theme"

export function StudioShell({ slug, actorScope, children }: { slug: string; actorScope: string; children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const search = useSearchParams()
  const urlProject = search.get("project")
  const [remembered, setRemembered] = useState<string | null>(null)
  const [dark, setDark] = useState(false)

  useEffect(() => {
    try {
      setRemembered(window.localStorage.getItem(lastProjectKey(actorScope)))
      setDark(window.localStorage.getItem(themeKey) === "dark")
    } catch {}
  }, [actorScope])

  const { projects, isLoading: projectsLoading, error: projectsError } = useStudioProjects()

  const rememberedValid = remembered && projects.some((p) => p.id === remembered) ? remembered : null
  const projectId = urlProject ?? rememberedValid

  const { detail, isLoading: detailLoading, error: detailError, mutate } = useStudioProject(projectId)

  const selectProject = useCallback(
    (id: string | null) => {
      try {
        if (id) window.localStorage.setItem(lastProjectKey(actorScope), id)
        else window.localStorage.removeItem(lastProjectKey(actorScope))
      } catch {}
      setRemembered(id)
      const params = new URLSearchParams(search.toString())
      if (id) params.set("project", id)
      else params.delete("project")
      const qs = params.toString()
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
    },
    [actorScope, pathname, router, search],
  )

  useEffect(() => {
    if (urlProject) {
      try {
        window.localStorage.setItem(lastProjectKey(actorScope), urlProject)
      } catch {}
    }
  }, [actorScope, urlProject])

  const toggleTheme = () => {
    setDark((d) => {
      try {
        window.localStorage.setItem(themeKey, d ? "light" : "dark")
      } catch {}
      return !d
    })
  }

  const activeProject = useMemo(() => {
    const fromList = projects.find((p) => p.id === projectId)
    if (fromList) return fromList
    const p = detail?.project
    return p ? { id: p.id, title: p.title, status: p.status, holdReason: p.holdReason, revision: p.revision, createdAt: p.createdAt } : null
  }, [projects, projectId, detail])

  const value: StudioContextValue = {
    actorScope,
    projectId,
    selectProject,
    projects,
    projectsLoading,
    projectsError,
    activeProject,
    detail,
    detailLoading,
    detailError,
    refreshDetail: () => void mutate(),
    href: (s) => studioHref(s, projectId),
  }

  const current = studioItem(slug)

  return (
    <StudioContext.Provider value={value}>
      <div data-epub-studio className={cn("flex min-h-[calc(100dvh-4rem)] min-w-0 font-sans", dark && "dark")}>
        <aside className="hidden w-64 shrink-0 border-r border-border bg-card lg:flex lg:flex-col" aria-label="EPUB studio">
          <StudioNav slug={slug} />
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="sticky top-0 z-20 flex min-h-14 items-center gap-2 border-b border-border bg-card/95 px-3 backdrop-blur sm:px-5">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open studio navigation">
                  <Menu aria-hidden />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72 p-0" data-epub-studio>
                <SheetHeader className="sr-only">
                  <SheetTitle>EPUB studio navigation</SheetTitle>
                </SheetHeader>
                <StudioNav slug={slug} />
              </SheetContent>
            </Sheet>
            <nav aria-label="Breadcrumb" className="hidden min-w-0 items-center gap-1.5 text-xs text-muted-foreground md:flex">
              <Link href="/modules/publishing/conversion-name" className="hover:text-foreground">
                Conversion
              </Link>
              <span aria-hidden>/</span>
              <Link href={studioHref("", projectId)} className="hover:text-foreground">
                EPUB Studio
              </Link>
              {current && current.item.slug && (
                <>
                  <span aria-hidden>/</span>
                  <span className="truncate font-medium text-foreground">{current.item.label}</span>
                </>
              )}
            </nav>
            <div className="ml-auto flex min-w-0 items-center gap-2">
              <ProjectSwitcher />
              <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}>
                {dark ? <Sun aria-hidden /> : <Moon aria-hidden />}
              </Button>
            </div>
          </div>
          <main className="flex min-w-0 flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
        </div>
      </div>
    </StudioContext.Provider>
  )
}

function StudioNav({ slug }: { slug: string }) {
  const { projectId, href } = useStudio()
  return (
    <div className="flex h-full flex-col">
      <Link href={href("")} className="flex items-center gap-2.5 border-b border-border px-4 py-4">
        <span className="flex size-8 items-center justify-center rounded-lg bg-navy text-navy-foreground">
          <BookOpen className="size-4" aria-hidden />
        </span>
        <span className="flex flex-col leading-tight">
          <span className="font-serif text-base font-semibold text-foreground">EPUB Studio</span>
          <span className="text-xs text-muted-foreground">Publishing workspace</span>
        </span>
      </Link>
      <nav className="studio-scroll flex flex-1 flex-col gap-5 overflow-y-auto px-3 py-4" aria-label="Studio tools">
        {STUDIO_NAV.map((group) => (
          <div key={group.id} className="flex flex-col gap-1">
            <p className="px-2 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">{group.label}</p>
            <ul className="flex flex-col gap-0.5">
              {group.items.map((item) => {
                const active = item.slug === slug
                const locked = item.needsProject && !projectId
                return (
                  <li key={item.slug || "overview"}>
                    <Link
                      href={href(item.slug)}
                      aria-current={active ? "page" : undefined}
                      title={locked ? "Select a project to use this tool" : item.hint}
                      className={cn(
                        "group flex min-h-9 items-center gap-2 rounded-md px-2 text-sm transition-colors",
                        active
                          ? "bg-accent font-medium text-primary"
                          : "text-foreground/80 hover:bg-muted hover:text-foreground",
                      )}
                    >
                      <span
                        aria-hidden
                        className={cn("h-4 w-0.5 rounded-full", active ? "bg-primary" : "bg-transparent")}
                      />
                      <span className="flex-1 truncate">{item.label}</span>
                      {locked && <Lock className="size-3 text-muted-foreground" aria-label="Requires a project" />}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  )
}

function ProjectSwitcher() {
  const { projects, projectsLoading, projectsError, activeProject, selectProject, href } = useStudio()
  const [query, setQuery] = useState("")
  const filtered = projects.filter((p) => p.title.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 12)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="h-9 max-w-[16rem] min-w-0 justify-between gap-2 sm:max-w-xs">
          <span className="flex min-w-0 flex-col items-start leading-tight">
            <span className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">Project</span>
            <span className="max-w-full truncate text-sm font-medium">
              {activeProject ? activeProject.title : projectsLoading ? "Loading…" : "Select a project"}
            </span>
          </span>
          <ChevronDown className="size-4 shrink-0 text-muted-foreground" aria-hidden />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80" data-epub-studio>
        <DropdownMenuLabel className="text-xs text-muted-foreground">Switch project</DropdownMenuLabel>
        <div className="px-2 pb-2">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.stopPropagation()}
              placeholder="Search projects"
              aria-label="Search projects"
              className="h-9 pl-8 text-sm"
            />
          </div>
        </div>
        {projectsError && <p className="px-3 py-2 text-xs text-destructive">{projectsError.message}</p>}
        {!projectsError && !projectsLoading && filtered.length === 0 && (
          <p className="px-3 py-2 text-xs text-muted-foreground">{projects.length ? "No projects match." : "No saved projects yet."}</p>
        )}
        <div className="max-h-72 overflow-y-auto">
          {filtered.map((p) => (
            <DropdownMenuItem key={p.id} onSelect={() => selectProject(p.id)} className="flex items-center gap-2 py-2">
              <span className="flex w-4 justify-center">{activeProject?.id === p.id && <Check className="size-4 text-primary" aria-hidden />}</span>
              <span className="min-w-0 flex-1 truncate text-sm">{p.title}</span>
              <StatusPill tone={statusTone(p.status)}>{statusLabel(p.status)}</StatusPill>
            </DropdownMenuItem>
          ))}
        </div>
        <DropdownMenuSeparator />
        {activeProject && <DropdownMenuItem onSelect={() => selectProject(null)}>Clear selection</DropdownMenuItem>}
        <DropdownMenuItem asChild>
          <Link href={href("workspace")}>
            <Plus aria-hidden /> New EPUB project
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
