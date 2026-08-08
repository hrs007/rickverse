import { useState, useEffect } from 'react'
import { useFilterStore } from '@/store/useFilterStore'

const STATUS_OPTIONS = ['', 'Alive', 'Dead', 'unknown'] as const
const GENDER_OPTIONS = ['', 'Female', 'Male', 'Genderless', 'unknown'] as const

function Pill<T extends string>({
  value,
  active,
  onClick,
}: {
  value: T
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors duration-150 ${
        active
          ? 'border-portal/50 bg-portal/15 text-portal'
          : 'border-hairline text-text-muted hover:border-text-faint hover:text-text-primary'
      }`}
    >
      {value === '' ? 'All' : value}
    </button>
  )
}

export function SearchFilters() {
  const { name, status, species, gender, setName, setStatus, setSpecies, setGender, reset } =
    useFilterStore()
  const [localName, setLocalName] = useState(name)
  const [localSpecies, setLocalSpecies] = useState(species)

  // Debounce free-text inputs so we don't fire a request per keystroke.
  useEffect(() => {
    const t = setTimeout(() => setName(localName), 400)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [localName])

  useEffect(() => {
    const t = setTimeout(() => setSpecies(localSpecies), 400)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [localSpecies])

  const hasActiveFilters = name || status || species || gender

  return (
    <div className="space-y-5 rounded-2xl border border-hairline bg-surface/60 p-5 backdrop-blur">
      <div className="relative">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-faint"
        >
          <circle cx="11" cy="11" r="7" strokeLinecap="round" />
          <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
        </svg>
        <input
          value={localName}
          onChange={(e) => setLocalName(e.target.value)}
          placeholder="Search by designation (e.g. Rick, Morty, Bird Person)…"
          className="w-full rounded-xl border border-hairline bg-void py-3 pl-11 pr-4 font-mono text-sm text-text-primary placeholder:text-text-faint focus:border-portal/50"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-text-faint">Status</p>
          <div className="flex flex-wrap gap-2">
            {STATUS_OPTIONS.map((opt) => (
              <Pill key={opt || 'all-status'} value={opt} active={status === opt} onClick={() => setStatus(opt)} />
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-text-faint">Gender</p>
          <div className="flex flex-wrap gap-2">
            {GENDER_OPTIONS.map((opt) => (
              <Pill key={opt || 'all-gender'} value={opt} active={gender === opt} onClick={() => setGender(opt)} />
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-end justify-between gap-4">
        <div className="max-w-xs flex-1">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-text-faint">Species</p>
          <input
            value={localSpecies}
            onChange={(e) => setLocalSpecies(e.target.value)}
            placeholder="Human, Alien, Robot…"
            className="w-full rounded-lg border border-hairline bg-void px-3 py-2 font-mono text-xs text-text-primary placeholder:text-text-faint focus:border-portal/50"
          />
        </div>
        {hasActiveFilters && (
          <button
            onClick={() => {
              reset()
              setLocalName('')
              setLocalSpecies('')
            }}
            className="whitespace-nowrap rounded-full border border-hairline px-3 py-2 font-mono text-xs uppercase tracking-widest text-text-muted transition-colors hover:border-danger/40 hover:text-danger"
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  )
}
