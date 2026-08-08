export function PortalSpinner({ label = 'Scanning the multiverse…' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
      <div
        className="h-12 w-12 animate-portal-spin rounded-full"
        style={{
          background: 'conic-gradient(from 0deg, var(--color-portal), transparent 40%, var(--color-rift), transparent 90%)',
          WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 4px), black calc(100% - 4px))',
          mask: 'radial-gradient(farthest-side, transparent calc(100% - 4px), black calc(100% - 4px))',
        }}
      />
      <p className="font-mono text-xs uppercase tracking-widest text-text-muted">{label}</p>
    </div>
  )
}
