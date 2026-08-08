import type { Status } from '@/types'

const statusMap: Record<Status, { color: string; label: string; pulse: boolean }> = {
  Alive: { color: 'bg-portal', label: 'Alive', pulse: true },
  Dead: { color: 'bg-danger', label: 'Dead', pulse: false },
  unknown: { color: 'bg-text-faint', label: 'Unknown', pulse: false },
}

export function StatusDot({ status, showLabel = true }: { status: Status; showLabel?: boolean }) {
  const s = statusMap[status] ?? statusMap.unknown
  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted">
      <span className="relative flex h-2 w-2">
        <span className={`h-2 w-2 rounded-full ${s.color} ${s.pulse ? 'animate-pulse-dot' : ''}`} />
      </span>
      {showLabel && <span>{s.label}</span>}
    </span>
  )
}
