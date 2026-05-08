/**
 * ATLAS ikon kütüphanesi.
 * Tutarlı stroke/boyut için minimalist line ikonlar kullanıyoruz.
 */

interface IconProps {
  className?: string
  size?: number
}

const base = (size = 16) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
})

export const PlusIcon = ({ className, size }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)

export const SendIcon = ({ className, size }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
)

export const PinIcon = ({ className, size }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path d="M12 17v5M9 3h6l-1 7c2 1 3 3 3 5H7c0-2 1-4 3-5L9 3z" />
  </svg>
)

export const PinFilledIcon = ({ className, size }: IconProps) => (
  <svg {...base(size)} className={className} fill="currentColor">
    <path d="M12 17v5M9 3h6l-1 7c2 1 3 3 3 5H7c0-2 1-4 3-5L9 3z" />
  </svg>
)

export const TrashIcon = ({ className, size }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
  </svg>
)

export const PencilIcon = ({ className, size }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path d="M12 20h9M16.5 3.5a2.121 2.121 0 113 3L7 19l-4 1 1-4L16.5 3.5z" />
  </svg>
)

export const MoreIcon = ({ className, size }: IconProps) => (
  <svg {...base(size)} className={className}>
    <circle cx="12" cy="12" r="1" fill="currentColor" />
    <circle cx="12" cy="5" r="1" fill="currentColor" />
    <circle cx="12" cy="19" r="1" fill="currentColor" />
  </svg>
)

export const CloseIcon = ({ className, size }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
)

export const MailIcon = ({ className, size }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <path d="M22 6l-10 7L2 6" />
  </svg>
)

export const LockIcon = ({ className, size }: IconProps) => (
  <svg {...base(size)} className={className}>
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0110 0v4" />
  </svg>
)

export const UserIcon = ({ className, size }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)

export const MenuIcon = ({ className, size }: IconProps) => (
  <svg {...base(size)} className={className}>
    <path d="M3 12h18M3 6h18M3 18h18" />
  </svg>
)
