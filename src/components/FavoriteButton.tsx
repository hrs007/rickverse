import { useFavoritesStore } from '@/store/useFavoritesStore'

export function FavoriteButton({ id, size = 'sm' }: { id: number; size?: 'sm' | 'lg' }) {
  const isFavorite = useFavoritesStore((s) => s.isFavorite(id))
  const toggleFavorite = useFavoritesStore((s) => s.toggleFavorite)

  const dims = size === 'lg' ? 'h-11 w-11' : 'h-8 w-8'

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggleFavorite(id)
      }}
      aria-pressed={isFavorite}
      aria-label={isFavorite ? 'Remove from roster' : 'Add to roster'}
      className={`flex ${dims} items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 ${
        isFavorite
          ? 'border-portal/50 bg-portal/15 text-portal'
          : 'border-white/10 bg-void/60 text-text-muted hover:border-portal/40 hover:text-portal'
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill={isFavorite ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth={1.8}
        className={size === 'lg' ? 'h-5 w-5' : 'h-4 w-4'}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11.645 20.91a.75.75 0 01-.708 0C7.226 18.943 3 15.478 3 11.13 3 8.28 5.28 6 8.13 6c1.6 0 3.037.75 3.87 1.94A4.615 4.615 0 0115.87 6C18.72 6 21 8.28 21 11.13c0 4.348-4.226 7.813-7.937 9.78z"
        />
      </svg>
    </button>
  )
}
