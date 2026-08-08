interface PortalAvatarProps {
  src: string
  alt: string
  size?: 'sm' | 'md' | 'lg'
}

const sizes = {
  sm: 'h-14 w-14 p-[2px]',
  md: 'h-full w-full p-[3px]',
  lg: 'h-40 w-40 sm:h-56 sm:w-56 p-1',
}

export function PortalAvatar({ src, alt, size = 'md' }: PortalAvatarProps) {
  return (
    <div
      className={`group/avatar relative shrink-0 rounded-full ${sizes[size]}`}
      style={{
        background: 'conic-gradient(from 0deg, var(--color-portal), var(--color-rift), var(--color-portal))',
      }}
    >
      <div className="h-full w-full overflow-hidden rounded-full bg-void">
        <img src={src} alt={alt} className="h-full w-full object-cover" loading="lazy" />
      </div>
    </div>
  )
}
