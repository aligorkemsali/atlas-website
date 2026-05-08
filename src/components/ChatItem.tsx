import { useEffect, useRef, useState } from 'react'
import type { Chat } from '@/types'
import { MoreIcon, PencilIcon, PinFilledIcon, PinIcon, TrashIcon } from './icons'

interface ChatItemProps {
  chat: Chat
  isActive: boolean
  onSelect: () => void
  onRename: (newTitle: string) => void
  onDelete: () => void
  onTogglePin: () => void
}

/**
 * Tek bir chat satırı. Hover'da üç-nokta menü çıkar.
 * Çift tıklayarak veya menüden "Yeniden adlandır" ile inline rename moduna girilir.
 */
export default function ChatItem({
  chat,
  isActive,
  onSelect,
  onRename,
  onDelete,
  onTogglePin,
}: ChatItemProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [draftTitle, setDraftTitle] = useState(chat.title)
  const [confirmDelete, setConfirmDelete] = useState(false)

  const menuRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Menü dışına tıklayınca kapat
  useEffect(() => {
    if (!menuOpen) return
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
        setConfirmDelete(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [menuOpen])

  // Edit moduna girince input'a fokuslan
  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus()
      inputRef.current?.select()
    }
  }, [isEditing])

  const startEditing = () => {
    setDraftTitle(chat.title)
    setIsEditing(true)
    setMenuOpen(false)
  }

  const commitRename = () => {
    const trimmed = draftTitle.trim()
    if (trimmed && trimmed !== chat.title) {
      onRename(trimmed)
    }
    setIsEditing(false)
  }

  const cancelRename = () => {
    setDraftTitle(chat.title)
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <div className="rounded-md border border-atlas-lavender/40 bg-atlas-violet/20 px-2 py-1.5">
        <input
          ref={inputRef}
          type="text"
          value={draftTitle}
          onChange={(e) => setDraftTitle(e.target.value)}
          onBlur={commitRename}
          onKeyDown={(e) => {
            if (e.key === 'Enter') commitRename()
            if (e.key === 'Escape') cancelRename()
          }}
          maxLength={80}
          className="w-full bg-transparent text-sm text-atlas-glow focus:outline-none"
        />
      </div>
    )
  }

  return (
    <div
      className={`group relative flex items-center rounded-md transition-all ${
        isActive
          ? 'border-l-2 border-atlas-lavender bg-atlas-violet/25'
          : 'border-l-2 border-transparent hover:bg-atlas-violet/10'
      }`}
    >
      <button
        onClick={onSelect}
        onDoubleClick={startEditing}
        className="flex flex-1 items-center gap-2 truncate px-3 py-2 text-left text-sm"
      >
        {chat.is_pinned && (
          <PinFilledIcon size={11} className="shrink-0 text-atlas-lavender/80" />
        )}
        <span
          className={`truncate ${
            isActive ? 'text-atlas-glow' : 'text-atlas-mist/75 group-hover:text-atlas-glow'
          }`}
        >
          {chat.title}
        </span>
      </button>

      {/* Üç nokta menü tetikleyici */}
      <button
        onClick={(e) => {
          e.stopPropagation()
          setMenuOpen((v) => !v)
        }}
        className={`mr-1 flex h-6 w-6 shrink-0 items-center justify-center rounded text-atlas-mist/60 transition-opacity hover:bg-atlas-violet/30 hover:text-atlas-glow ${
          menuOpen || isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
        aria-label="Sohbet seçenekleri"
      >
        <MoreIcon size={14} />
      </button>

      {/* Açılır menü */}
      {menuOpen && (
        <div
          ref={menuRef}
          className="absolute right-1 top-full z-30 mt-1 w-44 overflow-hidden rounded-lg border border-atlas-lavender/20 bg-atlas-deep/95 py-1 shadow-2xl backdrop-blur-xl"
        >
          <MenuButton
            icon={chat.is_pinned ? <PinFilledIcon size={14} /> : <PinIcon size={14} />}
            label={chat.is_pinned ? 'Sabitlemeyi kaldır' : 'Sabitle'}
            onClick={() => {
              onTogglePin()
              setMenuOpen(false)
            }}
          />
          <MenuButton
            icon={<PencilIcon size={14} />}
            label="Yeniden adlandır"
            onClick={startEditing}
          />
          <div className="my-1 border-t border-atlas-lavender/10" />
          <MenuButton
            icon={<TrashIcon size={14} />}
            label={confirmDelete ? 'Emin misin?' : 'Sil'}
            danger
            onClick={() => {
              if (confirmDelete) {
                onDelete()
                setMenuOpen(false)
              } else {
                setConfirmDelete(true)
              }
            }}
          />
        </div>
      )}
    </div>
  )
}

function MenuButton({
  icon,
  label,
  onClick,
  danger = false,
}: {
  icon: React.ReactNode
  label: string
  onClick: () => void
  danger?: boolean
}) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm transition-colors ${
        danger
          ? 'text-rose-300/80 hover:bg-rose-500/15 hover:text-rose-200'
          : 'text-atlas-mist hover:bg-atlas-violet/20 hover:text-atlas-glow'
      }`}
    >
      <span className="shrink-0">{icon}</span>
      <span>{label}</span>
    </button>
  )
}
