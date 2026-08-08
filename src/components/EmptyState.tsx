export function EmptyState({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-hairline px-6 py-24 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-hairline text-text-faint">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6">
          <circle cx="11" cy="11" r="7" strokeLinecap="round" />
          <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
        </svg>
      </div>
      <p className="font-display text-lg font-semibold text-text-primary">{title}</p>
      <p className="max-w-sm text-sm text-text-muted">{subtitle}</p>
    </div>
  )
}
