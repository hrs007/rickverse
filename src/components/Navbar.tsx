import { NavLink } from 'react-router-dom'
import { useFavoritesStore } from '@/store/useFavoritesStore'

const linkBase =
  'font-mono text-xs uppercase tracking-widest transition-colors duration-200 px-3 py-2 rounded-lg'

export function Navbar() {
  const favCount = useFavoritesStore((s) => s.favoriteIds.length)

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-void/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <NavLink to="/" className="flex items-center gap-3">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full"
            style={{ background: 'conic-gradient(from 0deg, var(--color-portal), var(--color-rift), var(--color-portal))' }}
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-void">
              <span className="h-2 w-2 rounded-full bg-portal" />
            </span>
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-text-primary">
            RICK<span className="text-portal">VERSE</span>
          </span>
        </NavLink>

        <nav className="flex items-center gap-1">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${linkBase} ${isActive ? 'bg-surface-raised text-portal' : 'text-text-muted hover:text-text-primary'}`
            }
          >
            Scan
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              `${linkBase} relative ${isActive ? 'bg-surface-raised text-portal' : 'text-text-muted hover:text-text-primary'}`
            }
          >
            Roster
            {favCount > 0 && (
              <span className="ml-2 rounded-full bg-portal/15 px-1.5 py-0.5 text-[10px] text-portal">
                {favCount}
              </span>
            )}
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
