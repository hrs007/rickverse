import { Link } from 'react-router-dom'
import { useFavoritesStore } from '@/store/useFavoritesStore'
import { useCharactersByIds } from '@/hooks/useCharacters'
import { CharacterCard } from '@/components/CharacterCard'
import { PortalSpinner } from '@/components/PortalSpinner'
import { ErrorState } from '@/components/ErrorState'
import { EmptyState } from '@/components/EmptyState'

export function Favorites() {
  const favoriteIds = useFavoritesStore((s) => s.favoriteIds)
  const clearFavorites = useFavoritesStore((s) => s.clearFavorites)
  const { data, isLoading, isError, error, refetch } = useCharactersByIds(favoriteIds)

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24">
      <div className="flex flex-col items-start justify-between gap-4 py-10 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-rift">Your citadel</p>
          <h1 className="mt-3 font-display text-3xl font-semibold text-text-primary sm:text-4xl">Roster</h1>
          <p className="mt-2 text-text-muted">Entities you've flagged for follow-up across the multiverse.</p>
        </div>
        {favoriteIds.length > 0 && (
          <button
            onClick={clearFavorites}
            className="rounded-full border border-hairline px-4 py-2 font-mono text-xs uppercase tracking-widest text-text-muted transition-colors hover:border-danger/40 hover:text-danger"
          >
            Clear roster
          </button>
        )}
      </div>

      {favoriteIds.length === 0 ? (
        <EmptyState
          title="No one's been recruited yet"
          subtitle="Tap the portal icon on any character to add them to your roster."
        />
      ) : isLoading ? (
        <PortalSpinner label="Reassembling roster…" />
      ) : isError ? (
        <ErrorState message={error?.message ?? 'Could not reassemble roster.'} onRetry={() => refetch()} />
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {data?.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      )}

      <div className="mt-10 text-center">
        <Link to="/" className="font-mono text-xs uppercase tracking-widest text-portal hover:underline">
          ← Continue scanning
        </Link>
      </div>
    </div>
  )
}
