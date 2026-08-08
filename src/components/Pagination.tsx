export function Pagination({
  page,
  totalPages,
  onChange,
}: {
  page: number
  totalPages: number
  onChange: (page: number) => void
}) {
  if (totalPages <= 1) return null

  const pages = new Set<number>([1, totalPages, page, page - 1, page + 1])
  const list = [...pages].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b)

  return (
    <nav className="flex items-center justify-center gap-1.5 pt-4" aria-label="Pagination">
      <button
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-hairline text-text-muted transition-colors hover:border-portal/40 hover:text-portal disabled:opacity-30 disabled:hover:border-hairline disabled:hover:text-text-muted"
        aria-label="Previous page"
      >
        ‹
      </button>

      {list.map((p, i) => {
        const prev = list[i - 1]
        const showGap = prev !== undefined && p - prev > 1
        return (
          <span key={p} className="flex items-center gap-1.5">
            {showGap && <span className="px-1 font-mono text-xs text-text-faint">···</span>}
            <button
              onClick={() => onChange(p)}
              aria-current={p === page ? 'page' : undefined}
              className={`flex h-9 min-w-9 items-center justify-center rounded-lg px-2 font-mono text-xs transition-colors ${
                p === page
                  ? 'bg-portal/15 text-portal border border-portal/40'
                  : 'border border-hairline text-text-muted hover:border-text-faint hover:text-text-primary'
              }`}
            >
              {p}
            </button>
          </span>
        )
      })}

      <button
        onClick={() => onChange(page + 1)}
        disabled={page >= totalPages}
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-hairline text-text-muted transition-colors hover:border-portal/40 hover:text-portal disabled:opacity-30 disabled:hover:border-hairline disabled:hover:text-text-muted"
        aria-label="Next page"
      >
        ›
      </button>
    </nav>
  )
}
