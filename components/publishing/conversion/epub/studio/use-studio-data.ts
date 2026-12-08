"use client"
import useSWR from "swr"

export type StudioProjectSummary = {
  id: string
  title: string
  status: string
  holdReason?: string | null
  revision: number
  createdAt: string
}

export class StudioFetchError extends Error {
  constructor(message: string, readonly status: number, readonly code?: string) {
    super(message)
  }
}

export async function studioFetcher(url: string) {
  const res = await fetch(url, { credentials: "same-origin", cache: "no-store" })
  let body: any = null
  try {
    body = await res.json()
  } catch {
    throw new StudioFetchError("The server returned an unreadable response.", res.status)
  }
  if (!res.ok || body?.success === false) {
    throw new StudioFetchError(body?.error ?? humanError(res.status), res.status, body?.code)
  }
  return body
}

function humanError(status: number) {
  if (status === 401) return "Your session has ended. Sign in again to continue."
  if (status === 403) return "You do not have permission to view this project."
  if (status === 404) return "This project could not be found. It may have been removed or you may not have access."
  if (status === 429) return "Too many requests. Please wait a moment and try again."
  return "This information is temporarily unavailable."
}

export function useStudioProjects() {
  const { data, error, isLoading, mutate } = useSWR("/api/conversion/epub/projects", studioFetcher, {
    revalidateOnFocus: false,
  })
  return { projects: (data?.items ?? []) as StudioProjectSummary[], error: error as StudioFetchError | undefined, isLoading, mutate }
}

export function useStudioProject(projectId: string | null) {
  const { data, error, isLoading, mutate } = useSWR(
    projectId ? `/api/conversion/epub/projects/${encodeURIComponent(projectId)}` : null,
    studioFetcher,
    { revalidateOnFocus: false },
  )
  return { detail: data ?? null, error: error as StudioFetchError | undefined, isLoading, mutate }
}

export function useStudioCapabilities() {
  const { data } = useSWR("/api/conversion/epub/capabilities", studioFetcher, { revalidateOnFocus: false, shouldRetryOnError: false })
  return data ?? null
}

export const STATUS_LABEL: Record<string, string> = {
  draft: "Draft",
  submitted: "Submitted",
  intake: "Intake",
  on_hold: "On hold",
  held: "On hold",
  in_progress: "In progress",
  processing: "Processing",
  review: "Awaiting review",
  awaiting_review: "Awaiting review",
  approved: "Approved",
  delivered: "Delivered",
  completed: "Completed",
  cancelled: "Cancelled",
}

export function statusLabel(status?: string | null) {
  if (!status) return "Unknown"
  return STATUS_LABEL[status] ?? status.replaceAll("_", " ").replace(/^\w/, (c) => c.toUpperCase())
}

export type StatusTone = "neutral" | "info" | "success" | "warning" | "danger"

export function statusTone(status?: string | null): StatusTone {
  if (!status) return "neutral"
  if (/deliver|complete|approved|pass/.test(status)) return "success"
  if (/hold|review|warn/.test(status)) return "warning"
  if (/fail|error|reject|cancel/.test(status)) return "danger"
  if (/progress|process|submit|intake/.test(status)) return "info"
  return "neutral"
}

export function formatDate(value?: string | number | Date | null) {
  if (!value) return "Not recorded"
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return "Not recorded"
  return d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })
}

export function formatDateTime(value?: string | number | Date | null) {
  if (!value) return "Not recorded"
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return "Not recorded"
  return d.toLocaleString(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })
}

export function formatBytes(n?: number | null) {
  if (!n || n < 0) return "—"
  const units = ["B", "KB", "MB", "GB"]
  let i = 0
  let v = n
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024
    i++
  }
  return `${v.toFixed(v < 10 && i > 0 ? 1 : 0)} ${units[i]}`
}
