export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-danger/20 bg-danger/5 px-6 py-20 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-danger/30 text-danger">
        !
      </div>
      <div>
        <p className="font-display text-lg font-semibold text-text-primary">Transmission failed</p>
        <p className="mt-1 text-sm text-text-muted">{message}</p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="rounded-full border border-danger/30 px-4 py-2 font-mono text-xs uppercase tracking-widest text-danger transition-colors hover:bg-danger/10"
        >
          Retry scan
        </button>
      )}
    </div>
  )
}
