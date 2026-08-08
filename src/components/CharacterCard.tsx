import { Link } from 'react-router-dom'
import type { Character } from '@/types'
import { StatusDot } from './StatusDot'
import { FavoriteButton } from './FavoriteButton'

export function CharacterCard({ character }: { character: Character }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-hairline bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-portal/40 hover:shadow-[0_0_0_1px_rgba(151,206,76,0.15),0_20px_40px_-20px_rgba(151,206,76,0.25)]">
      <Link to={`/character/${character.id}`} className="block">
        <div className="relative aspect-square overflow-hidden">
          <img
            src={character.image}
            alt={character.name}
            loading="lazy"
            className="h-full w-full scale-100 object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-90" />
          <div className="scanlines pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>
        <div className="space-y-2 p-4">
          <h3 className="truncate font-display text-base font-semibold text-text-primary">
            {character.name}
          </h3>
          <div className="flex items-center justify-between">
            <StatusDot status={character.status} />
            <span className="font-mono text-xs text-text-faint">#{String(character.id).padStart(3, '0')}</span>
          </div>
          <p className="truncate text-sm text-text-muted">
            {character.species}
            {character.type ? ` · ${character.type}` : ''}
          </p>
        </div>
      </Link>
      <div className="absolute right-3 top-3">
        <FavoriteButton id={character.id} />
      </div>
    </div>
  )
}
