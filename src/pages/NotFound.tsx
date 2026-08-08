import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-5 py-32 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-rift">Error 404</p>
      <h1 className="font-display text-3xl font-semibold text-text-primary">This dimension doesn't exist</h1>
      <p className="text-text-muted">The coordinates you scanned don't map to anything in this reality.</p>
      <Link
        to="/"
        className="mt-2 rounded-full border border-portal/40 bg-portal/10 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-portal transition-colors hover:bg-portal/20"
      >
        Return to base reality
      </Link>
    </div>
  )
}
