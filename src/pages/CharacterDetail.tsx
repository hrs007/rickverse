import { Link, useParams } from 'react-router-dom'
import { useCharacter, useEpisodes } from '@/hooks/useCharacters'
import { PortalAvatar } from '@/components/PortalAvatar'
import { StatusDot } from '@/components/StatusDot'
import { FavoriteButton } from '@/components/FavoriteButton'
import { PortalSpinner } from '@/components/PortalSpinner'
import { ErrorState } from '@/components/ErrorState'

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-hairline bg-void/60 p-4">
      <p className="font-mono text-[10px] uppercase tracking-widest text-text-faint">{label}</p>
      <p className="mt-1 truncate font-display text-sm font-medium text-text-primary">{value}</p>
    </div>
  )
}

export function CharacterDetail() {
  const { id } = useParams<{ id: string }>()
  const { data: character, isLoading, isError, error, refetch } = useCharacter(id)
  const { data: episodes, isLoading: episodesLoading } = useEpisodes(character?.episode ?? [])

  if (isLoading) return <div className="mx-auto max-w-4xl px-5"><PortalSpinner label="Locating entity…" /></div>
  if (isError || !character)
    return (
      <div className="mx-auto max-w-4xl px-5">
        <ErrorState message={error?.message ?? 'Entity not found in this dimension.'} onRetry={() => refetch()} />
      </div>
    )

  return (
    <div className="mx-auto max-w-4xl px-5 pb-24">
      <Link to="/" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-text-muted hover:text-portal">
        ← Back to scan
      </Link>

      <div className="mt-6 flex flex-col items-center gap-6 rounded-3xl border border-hairline bg-surface/50 p-8 sm:flex-row sm:items-start">
        <PortalAvatar src={character.image} alt={character.name} size="lg" />

        <div className="flex-1 text-center sm:text-left">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row sm:items-start">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-portal">
                Designation #{String(character.id).padStart(3, '0')}
              </p>
              <h1 className="mt-1 font-display text-3xl font-semibold text-text-primary sm:text-4xl">
                {character.name}
              </h1>
              <div className="mt-2 flex justify-center sm:justify-start">
                <StatusDot status={character.status} />
              </div>
            </div>
            <FavoriteButton id={character.id} size="lg" />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <Stat label="Species" value={character.species} />
            <Stat label="Gender" value={character.gender} />
            <Stat label="Type" value={character.type || '—'} />
            <Stat label="Origin" value={character.origin.name} />
            <Stat label="Last seen" value={character.location.name} />
            <Stat label="First scanned" value={new Date(character.created).toLocaleDateString()} />
          </div>
        </div>
      </div>

      <section className="mt-8">
        <h2 className="font-display text-lg font-semibold text-text-primary">
          Episode appearances <span className="text-text-faint">({character.episode.length})</span>
        </h2>

        {episodesLoading ? (
          <PortalSpinner label="Pulling episode logs…" />
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {episodes?.map((ep) => (
              <div key={ep.id} className="flex items-center justify-between rounded-xl border border-hairline bg-surface/40 p-4">
                <div>
                  <p className="font-display text-sm font-medium text-text-primary">{ep.name}</p>
                  <p className="mt-1 font-mono text-xs text-text-faint">{ep.episode} · {ep.air_date}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
