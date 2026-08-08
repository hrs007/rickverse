import { useFilterStore } from '@/store/useFilterStore'
import { useCharacters } from '@/hooks/useCharacters'
import { SearchFilters } from '@/components/SearchFilters'
import { CharacterCard } from '@/components/CharacterCard'
import { Pagination } from '@/components/Pagination'
import { PortalSpinner } from '@/components/PortalSpinner'
import { ErrorState } from '@/components/ErrorState'
import { EmptyState } from '@/components/EmptyState'

export function Home() {
  const filters = useFilterStore()
  const { data, isLoading, isFetching, isError, error, refetch } = useCharacters({
    name: filters.name,
    status: filters.status,
    species: filters.species,
    gender: filters.gender,
    page: filters.page,
  })

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24">
      <section className="scanlines relative overflow-hidden rounded-3xl border border-hairline bg-surface/40 px-6 py-14 sm:px-12">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, var(--color-portal), transparent 70%)' }}
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, var(--color-rift), transparent 70%)' }}
        />
        <p className="relative font-mono text-xs uppercase tracking-[0.3em] text-portal">Interdimensional archive</p>
        <h1 className="relative mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight text-text-primary sm:text-5xl">
          Catalogue every citizen of the multiverse.
        </h1>
        <p className="relative mt-4 max-w-xl text-text-muted">
          Live data pulled from the Rick and Morty archive — {data?.info.count ?? '…'} entities
          scanned across infinite realities. Search, filter, and build your own roster.
        </p>
      </section>

      <section className="mt-8">
        <SearchFilters />
      </section>

      <section className="mt-8 min-h-[400px]">
        {isLoading ? (
          <PortalSpinner />
        ) : isError ? (
          <ErrorState message={error?.message ?? 'Unknown anomaly.'} onRetry={() => refetch()} />
        ) : !data || data.results.length === 0 ? (
          <EmptyState
            title="No matches in this dimension"
            subtitle="Try a different name, or loosen your status, species, and gender filters."
          />
        ) : (
          <>
            <div className={`grid grid-cols-2 gap-4 transition-opacity duration-200 sm:grid-cols-3 lg:grid-cols-4 ${isFetching ? 'opacity-60' : 'opacity-100'}`}>
              {data.results.map((character) => (
                <CharacterCard key={character.id} character={character} />
              ))}
            </div>
            <Pagination page={filters.page} totalPages={data.info.pages} onChange={filters.setPage} />
          </>
        )}
      </section>
    </div>
  )
}
