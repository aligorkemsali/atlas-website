import { useEffect, useRef } from 'react'
import type { User } from '@/types'
import { CloseIcon } from './icons'

interface ProfileMenuProps {
  user: User
  open: boolean
  onClose: () => void
  onLogout: () => void
}

/**
 * Kullanıcı dropdown menüsü.
 * Sidebar'daki avatar tıklamasıyla açılır, logout buradan yapılır.
 */
export default function ProfileMenu({ user, open, onClose, onLogout }: ProfileMenuProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose()
    }
    const escape = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('mousedown', handler)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('mousedown', handler)
      document.removeEventListener('keydown', escape)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      ref={ref}
      className="absolute bottom-full left-2 right-2 z-30 mb-2 overflow-hidden rounded-xl border border-atlas-lavender/20 bg-atlas-deep/95 shadow-2xl backdrop-blur-xl animate-fade-in"
    >
      {/* Üst başlık */}
      <div className="flex items-center justify-between border-b border-atlas-lavender/10 px-4 py-3">
        <div className="text-[10px] tracking-[0.2em] text-atlas-lavender/70">PROFİL</div>
        <button
          onClick={onClose}
          className="flex h-6 w-6 items-center justify-center rounded text-atlas-mist/60 hover:bg-atlas-violet/20 hover:text-atlas-glow"
        >
          <CloseIcon size={12} />
        </button>
      </div>

      {/* Kullanıcı bilgisi */}
      <div className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-atlas-violet to-atlas-dusk text-sm font-medium text-atlas-glow">
            {(user.name ?? user.email).charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-medium text-atlas-glow">
              {user.name ?? user.email.split('@')[0]}
            </div>
            <div className="truncate text-xs text-atlas-mist/60">{user.email}</div>
          </div>
        </div>
      </div>

      <div className="border-t border-atlas-lavender/10 p-1.5">
        <button
          onClick={onLogout}
          className="w-full rounded-md px-3 py-2 text-left text-sm text-rose-300/80 transition-colors hover:bg-rose-500/15 hover:text-rose-200"
        >
          Çıkış yap
        </button>
      </div>
    </div>
  )
}
