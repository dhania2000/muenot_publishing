"use client"
import Link from "next/link"
import { useMemo, useState } from "react"
import { Download, FileCheck2, MonitorSmartphone, ShieldCheck, Smartphone, Tablet } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { EpubPreview, EpubReports } from "../epub-project-panels"
import { EpubRequirements } from "../epub-requirements"
import { useProjectGate } from "./studio-design-pages"
import { CapabilityNotice, EmptyPanel, Metric, Panel, Segmented, StatusPill, StudioPageHeader } from "./studio-ui"
import { formatBytes, formatDateTime, statusLabel, statusTone } from "./use-studio-data"

type Finding = { severity: string; message: string; location?: string; resolved?: boolean; assessment?: string }

function findingsOf(reports: any[], match: RegExp): { reports: any[]; findings: Finding[] } {
  const picked = reports.filter((r) => match.test(String(r.kind ?? r.type ?? "")))
  const findings: Finding[] = picked.flatMap((r) => {
    const f = r.findings ?? r.result?.findings ?? r.summary?.findings ?? []
    return Array.isArray(f) ? f : []
  })
  return { reports: picked, findings }
}

function SeverityBreakdown({ findings }: { findings: Finding[] }) {
  const open = findings.filter((f) => !f.resolved)
  const by = (re: RegExp) => open.filter((f) => re.test(String(f.severity).toLowerCase())).length
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <Metric label="Critical / errors" value={by(/crit|error|fatal|serious/)} tone={by(/crit|error|fatal|serious/) ? "danger" : "success"} />
      <Metric label="Warnings" value={by(/warn|moderate/)} tone={by(/warn|moderate/) ? "warning" : undefined} />
      <Metric label="Notices" value={by(/info|minor|notice|usage/)} />
      <Metric label="Resolved" value={findings.length - open.length} tone="success" />
    </div>
  )
}

function FindingsTable({ findings }: { findings: Finding[] }) {
  const [filter, setFilter] = useState<"open" | "all">("open")
  const list = findings.filter((f) => filter === "all" || !f.resolved)
  return (
    <Panel
      title="Findings"
      description={`${list.length} shown`}
      actions={<Segmented label="Finding filter" value={filter} onChange={setFilter} options={[{ value: "open", label: "Open" }, { value: "all", label: "All" }]} />}
      bodyClassName="p-0"
    >
      {list.length === 0 ? (
        <div className="p-4">
          <EmptyPanel icon={FileCheck2} title="No open findings" description="Run a check to populate results, or everything has been resolved." />
        </div>
      ) : (
        <ul className="divide-y divide-border">
          {list.slice(0, 200).map((f, i) => (
            <li key={i} className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-start sm:gap-4">
              <StatusPill tone={/crit|error|fatal|serious/i.test(f.severity) ? "danger" : /warn|moderate/i.test(f.severity) ? "warning" : "neutral"} className="w-fit">
                {f.severity}
              </StatusPill>
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <p className="text-sm leading-relaxed text-foreground">{f.message}</p>
                {f.location && <p className="truncate font-mono text-xs text-muted-foreground">{f.location}</p>}
              </div>
              {f.assessment === "manual" && <StatusPill tone="info">Manual check</StatusPill>}
            </li>
          ))}
        </ul>
      )}
    </Panel>
  )
}

function QaPage({ kind, title, description, match, requirementsPage }: { kind: string; title: string; description: string; match: RegExp; requirementsPage: string }) {
  const { gate, s } = useProjectGate(kind)
  const { findings, reports } = useMemo(() => findingsOf(s.detail?.reports ?? [], match), [s.detail, match])
  return (
    <>
      <StudioPageHeader eyebrow="Quality Assurance" title={title} description={description} />
      {gate ?? (
        <>
          <SeverityBreakdown findings={findings} />
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
            <FindingsTable findings={findings} />
            <div className="flex flex-col gap-6">
              <Panel title="Report runs" description={`${reports.length} on record`}>
                {reports.length === 0 ? (
                  <p className="text-sm leading-relaxed text-muted-foreground">No {kind.toLowerCase()} report has been produced for this revision yet.</p>
                ) : (
                  <ul className="flex flex-col gap-2">
                    {reports.slice(0, 8).map((r, i) => (
                      <li key={r.id ?? i} className="flex items-center gap-2 text-sm">
                        <span className="flex-1 truncate">{formatDateTime(r.created_at ?? r.createdAt)}</span>
                        <StatusPill tone={statusTone(r.status)}>{statusLabel(r.status)}</StatusPill>
                      </li>
                    ))}
                  </ul>
                )}
              </Panel>
              <details className="rounded-xl border border-border bg-card p-4">
                <summary className="cursor-pointer text-sm font-medium">Profile requirements</summary>
                <div className="pt-3">
                  <EpubRequirements page={requirementsPage} />
                </div>
              </details>
            </div>
          </div>
          <Panel title="All project reports" description="Full report history with discussion links.">
            <EpubReports data={s.detail} onDiscuss={() => {}} />
          </Panel>
        </>
      )}
    </>
  )
}

const A11Y = /access|a11y|ace|wcag/i
const VALID = /valid|epubcheck|check/i

export function StudioAccessibility() {
  return <QaPage kind="Accessibility" title="Accessibility checks" description="WCAG and EPUB Accessibility audit results, with manual checks called out for a human reviewer." match={A11Y} requirementsPage="accessibility-checks" />
}

export function StudioValidation() {
  return <QaPage kind="Validation" title="EPUB validation" description="EPUBCheck conformance results for the current package revision." match={VALID} requirementsPage="epub-validation" />
}

const DEVICES = {
  phone: { label: "Phone", icon: Smartphone, w: "max-w-[22rem]", ratio: "aspect-[9/19]" },
  tablet: { label: "Tablet", icon: Tablet, w: "max-w-xl", ratio: "aspect-[3/4]" },
  desktop: { label: "Desktop", icon: MonitorSmartphone, w: "max-w-4xl", ratio: "aspect-[16/10]" },
} as const

export function StudioReaderPreview() {
  const { gate, s } = useProjectGate("Reader Preview")
  const [device, setDevice] = useState<keyof typeof DEVICES>("tablet")
  const d = DEVICES[device]
  return (
    <>
      <StudioPageHeader
        eyebrow="Quality Assurance"
        title="Reader preview"
        description="Inspect the converted book inside device frames before release."
        actions={!gate && <Segmented label="Device" value={device} onChange={setDevice} options={(Object.keys(DEVICES) as (keyof typeof DEVICES)[]).map((k) => ({ value: k, label: DEVICES[k].label, icon: DEVICES[k].icon }))} />}
      />
      {gate ?? (
        <>
          <CapabilityNotice title="Simulated device frames">
            Frames approximate screen proportions; rendering uses your browser engine, not a specific e-reader.
          </CapabilityNotice>
          <div className="flex justify-center rounded-xl border border-border bg-muted p-4 sm:p-8">
            <div className={cn("w-full rounded-[1.75rem] border-8 border-navy bg-navy shadow-lg", d.w)}>
              <div className={cn("studio-scroll w-full overflow-auto rounded-[1.1rem] bg-paper text-paper-ink", d.ratio)}>
                <div className="p-4">
                  <EpubPreview data={s.detail} />
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  )
}

export function StudioExport() {
  const { gate, s } = useProjectGate("Export & Delivery")
  const outputs: any[] = s.detail?.outputs ?? []
  const decisions: any[] = s.detail?.decisions ?? []
  return (
    <>
      <StudioPageHeader
        eyebrow="Delivery & Records"
        title="Export & delivery"
        description="Release-ready packages, approval decisions and handover for this project."
        actions={
          !gate && (
            <Button asChild variant="outline">
              <Link href={s.href("epub-validation")}>
                <ShieldCheck aria-hidden /> Review validation
              </Link>
            </Button>
          )
        }
      />
      {gate ?? (
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
          <Panel title="Packages" description={`${outputs.length} produced`} bodyClassName="p-0">
            {outputs.length === 0 ? (
              <div className="p-4">
                <EmptyPanel icon={Download} title="No packages yet" description="Packages appear here once conversion finishes and the build is recorded for this revision." />
              </div>
            ) : (
              <ul className="divide-y divide-border">
                {outputs.map((o, i) => (
                  <li key={o.id ?? i} className="flex flex-wrap items-center gap-3 px-4 py-3">
                    <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <p className="truncate text-sm font-medium">{o.name ?? o.filename ?? `${o.kind ?? "EPUB"} package`}</p>
                      <p className="text-xs text-muted-foreground">
                        {String(o.kind ?? o.format ?? "epub").toUpperCase()} · {formatBytes(o.size ?? o.byte_size)} · {formatDateTime(o.created_at ?? o.createdAt)}
                      </p>
                    </div>
                    {o.status && <StatusPill tone={statusTone(o.status)}>{statusLabel(o.status)}</StatusPill>}
                    {o.url || o.downloadUrl ? (
                      <Button asChild size="sm" variant="outline">
                        <a href={o.url ?? o.downloadUrl}>
                          <Download aria-hidden /> Download
                        </a>
                      </Button>
                    ) : null}
                  </li>
                ))}
              </ul>
            )}
          </Panel>
          <Panel title="Approval decisions" description={`${decisions.length} recorded`}>
            {decisions.length === 0 ? (
              <p className="text-sm leading-relaxed text-muted-foreground">No approval decision has been recorded yet.</p>
            ) : (
              <ul className="flex flex-col gap-3">
                {decisions.slice(0, 10).map((d, i) => (
                  <li key={d.id ?? i} className="flex flex-col gap-1">
                    <StatusPill tone={statusTone(d.decision ?? d.status)} className="w-fit">
                      {statusLabel(d.decision ?? d.status)}
                    </StatusPill>
                    {d.note && <p className="text-sm text-foreground">{d.note}</p>}
                    <p className="text-xs text-muted-foreground">{formatDateTime(d.created_at ?? d.createdAt)}</p>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>
      )}
    </>
  )
}
