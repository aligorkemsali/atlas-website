import { useMemo, useState } from 'react'
import type { Chat, User } from '@/types'
import AtlasLogo from './AtlasLogo'
import ChatItem from './ChatItem'
import { CloseIcon, PlusIcon } from './icons'
import ProfileMenu from './ProfileMenu'

interface SidebarProps {
  chats: Chat[]
  activeChatId: string | null
  user: User | null
  isOpen: boolean
  onClose: () => void
  onSelectChat: (id: string) => void
  onNewChat: () => void
  onLoginClick: () => void
  onLogout: () => void
  onRenameChat: (id: string, newTitle: string) => void
  onDeleteChat: (id: string) => void
  onTogglePin: (id: string) => void
}

export default function Sidebar({
  chats,
  activeChatId,
  user,
  isOpen,
  onClose,
  onSelectChat,
  onNewChat,
  onLoginClick,
  onLogout,
  onRenameChat,
  onDeleteChat,
  onTogglePin,
}: SidebarProps) {
  const [profileOpen, setProfileOpen] = useState(false)
  // Sabitlenmişler ve diğerleri ayrı listeler
  const { pinned, regular } = useMemo(() => {
    const sortByUpdated = (a: Chat, b: Chat) =>
      new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    return {
      pinned: chats.filter((c) => c.is_pinned).sort(sortByUpdated),
      regular: chats.filter((c) => !c.is_pinned).sort(sortByUpdated),
    }
  }, [chats])

  return (
    <>
      {/* Mobile karartı — sidebar açıkken arkayı karartır */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-30 bg-atlas-void/60 backdrop-blur-sm transition-opacity md:hidden ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <aside
        className={`fixed left-0 top-0 z-40 flex h-full w-72 flex-col border-r border-atlas-lavender/15 bg-atlas-deep/85 px-4 py-5 backdrop-blur-xl transition-transform md:relative md:z-10 md:w-64 md:translate-x-0 md:bg-atlas-deep/70 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Üst — logo + mobile kapatma butonu */}
        <div className="mb-7 flex items-center justify-between">
          <AtlasLogo />
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-md text-atlas-mist/60 hover:bg-atlas-violet/20 hover:text-atlas-glow md:hidden"
            aria-label="Menüyü kapat"
          >
            <CloseIcon size={16} />
          </button>
        </div>

        {/* New chat */}
        <button
          onClick={onNewChat}
          className="mb-6 flex w-full items-center gap-2 rounded-lg border border-atlas-lavender/30 bg-atlas-violet/20 px-3 py-2.5 text-sm text-atlas-glow transition-all hover:border-atlas-lavender/50 hover:bg-atlas-violet/30"
        >
          <PlusIcon size={15} />
          <span>Yeni sohbet</span>
        </button>

        {/* Chat listeleri */}
        <div className="atlas-scroll flex-1 overflow-y-auto pr-1">
          {chats.length === 0 ? (
            <div className="px-3 py-2 text-xs italic text-atlas-mist/50">
              Henüz sohbet yok
            </div>
          ) : (
            <>
              {pinned.length > 0 && (
                <ChatGroup label="SABİTLENMİŞ">
                  {pinned.map((chat) => (
                    <ChatItem
                      key={chat.id}
                      chat={chat}
                      isActive={activeChatId === chat.id}
                      onSelect={() => onSelectChat(chat.id)}
                      onRename={(t) => onRenameChat(chat.id, t)}
                      onDelete={() => onDeleteChat(chat.id)}
                      onTogglePin={() => onTogglePin(chat.id)}
                    />
                  ))}
                </ChatGroup>
              )}

              {regular.length > 0 && (
                <ChatGroup label="SON SOHBETLER" topSpacing={pinned.length > 0}>
                  {regular.map((chat) => (
                    <ChatItem
                      key={chat.id}
                      chat={chat}
                      isActive={activeChatId === chat.id}
                      onSelect={() => onSelectChat(chat.id)}
                      onRename={(t) => onRenameChat(chat.id, t)}
                      onDelete={() => onDeleteChat(chat.id)}
                      onTogglePin={() => onTogglePin(chat.id)}
                    />
                  ))}
                </ChatGroup>
              )}
            </>
          )}
        </div>

        {/* Alt — login / profil */}
        <div className="relative mt-3 border-t border-atlas-lavender/15 pt-3">
          {user ? (
            <>
              <ProfileMenu
                user={user}
                open={profileOpen}
                onClose={() => setProfileOpen(false)}
                onLogout={() => {
                  setProfileOpen(false)
                  onLogout()
                }}
              />
              <button
                onClick={() => setProfileOpen((v) => !v)}
                className="flex w-full items-center gap-3 rounded-md p-1 transition-all hover:bg-atlas-violet/10"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-atlas-violet to-atlas-dusk text-xs font-medium text-atlas-glow">
                  {(user.name ?? user.email).charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1 text-left">
                  <div className="truncate text-xs text-atlas-glow">
                    {user.name ?? user.email.split('@')[0]}
                  </div>
                  <div className="truncate text-[10px] text-atlas-lavender/70">
                    {user.email}
                  </div>
                </div>
              </button>
            </>
          ) : (
            <button
              onClick={onLoginClick}
              className="w-full rounded-lg border border-atlas-lavender/30 bg-atlas-violet/15 px-3 py-2 text-sm text-atlas-glow transition-all hover:bg-atlas-violet/30"
            >
              Giriş yap
            </button>
          )}
        </div>
      </aside>
    </>
  )
}

function ChatGroup({
  label,
  topSpacing = false,
  children,
}: {
  label: string
  topSpacing?: boolean
  children: React.ReactNode
}) {
  return (
    <div className={topSpacing ? 'mt-5' : ''}>
      <div className="mb-2 px-1 text-[10px] tracking-[0.2em] text-atlas-lavender/60">
        {label}
      </div>
      <div className="space-y-0.5">{children}</div>
    </div>
  )
}
