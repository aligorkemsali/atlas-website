import { useEffect, useMemo, useState } from 'react'
import AuthModal from './components/AuthModal'
import ChatArea from './components/ChatArea'
import Sidebar from './components/Sidebar'
import StarryBackground from './components/StarryBackground'
import { sendChatRequest } from './lib/chatApi'
import type { Chat, Message, User } from './types'

/**
 * Şu anki haliyle App; chat state'ini in-memory tutuyor.
 * Sonraki adımda Supabase entegrasyonu gelince bu state'ler
 * veritabanından okunup yazılacak.
 */
export default function App() {
  const [user, setUser] = useState<User | null>(null)
  const [chats, setChats] = useState<Chat[]>([])
  const [messagesByChat, setMessagesByChat] = useState<Record<string, Message[]>>({})
  const [activeChatId, setActiveChatId] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  // UI state
  const [authOpen, setAuthOpen] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false) // mobile drawer

  const activeChat = useMemo(
    () => chats.find((c) => c.id === activeChatId) ?? null,
    [chats, activeChatId],
  )
  const activeMessages = activeChatId ? messagesByChat[activeChatId] ?? [] : []

  // Desktop'ta sidebar her zaman açık, mobile'da kapalı başlasın
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const sync = () => setSidebarOpen(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  // ─────────────────────────────────────────────
  // Chat actions
  // ─────────────────────────────────────────────

  const createChat = (initialTitle = 'Yeni sohbet'): Chat => ({
    id: crypto.randomUUID(),
    user_id: user?.id ?? 'guest',
    title: initialTitle,
    is_pinned: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  })

  const handleNewChat = () => {
    const newChat = createChat()
    setChats((prev) => [newChat, ...prev])
    setMessagesByChat((prev) => ({ ...prev, [newChat.id]: [] }))
    setActiveChatId(newChat.id)
    // Mobile'da menüyü kapat
    if (window.matchMedia('(max-width: 767px)').matches) {
      setSidebarOpen(false)
    }
  }

  const handleSelectChat = (id: string) => {
    setActiveChatId(id)
    if (window.matchMedia('(max-width: 767px)').matches) {
      setSidebarOpen(false)
    }
  }

  const handleRenameChat = (id: string, newTitle: string) => {
    setChats((prev) =>
      prev.map((c) => (c.id === id ? { ...c, title: newTitle, updated_at: new Date().toISOString() } : c)),
    )
  }

  const handleDeleteChat = (id: string) => {
    setChats((prev) => prev.filter((c) => c.id !== id))
    setMessagesByChat((prev) => {
      const copy = { ...prev }
      delete copy[id]
      return copy
    })
    if (activeChatId === id) {
      setActiveChatId(null)
    }
  }

  const handleTogglePin = (id: string) => {
    setChats((prev) =>
      prev.map((c) => (c.id === id ? { ...c, is_pinned: !c.is_pinned } : c)),
    )
  }

  // ─────────────────────────────────────────────
  // Mesaj gönderme
  // ─────────────────────────────────────────────

  const handleSendMessage = async (content: string) => {
    let chatId = activeChatId
    if (!chatId) {
      const newChat = createChat(content.slice(0, 40))
      setChats((prev) => [newChat, ...prev])
      setMessagesByChat((prev) => ({ ...prev, [newChat.id]: [] }))
      setActiveChatId(newChat.id)
      chatId = newChat.id
    }

    const userMessage: Message = {
      id: crypto.randomUUID(),
      chat_id: chatId,
      role: 'user',
      content,
      created_at: new Date().toISOString(),
    }

    const updatedHistory = [...(messagesByChat[chatId] ?? []), userMessage]
    setMessagesByChat((prev) => ({ ...prev, [chatId!]: updatedHistory }))
    setIsLoading(true)

    // İlk mesajsa chat başlığını mesajdan üret
    setChats((prev) =>
      prev.map((c) =>
        c.id === chatId
          ? {
              ...c,
              title: c.title === 'Yeni sohbet' ? content.slice(0, 40) : c.title,
              updated_at: new Date().toISOString(),
            }
          : c,
      ),
    )

    try {
      const reply = await sendChatRequest(updatedHistory)
      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        chat_id: chatId,
        role: 'assistant',
        content: reply,
        created_at: new Date().toISOString(),
      }
      setMessagesByChat((prev) => ({
        ...prev,
        [chatId!]: [...updatedHistory, assistantMessage],
      }))
    } catch (err) {
      const errorMessage: Message = {
        id: crypto.randomUUID(),
        chat_id: chatId,
        role: 'assistant',
        content: '⚠ Modele bağlanırken bir hata oluştu. Lütfen tekrar dene.',
        created_at: new Date().toISOString(),
      }
      setMessagesByChat((prev) => ({
        ...prev,
        [chatId!]: [...updatedHistory, errorMessage],
      }))
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  // ─────────────────────────────────────────────
  // Auth
  // ─────────────────────────────────────────────

  const handleAuth = (newUser: User) => {
    setUser(newUser)
    setAuthOpen(false)
  }

  const handleLogout = () => {
    setUser(null)
    // İstersek burada chat'leri de temizleyebiliriz, şimdilik dursun
  }

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-atlas-night">
      <StarryBackground />
      <div className="relative flex h-full w-full">
        <Sidebar
          chats={chats}
          activeChatId={activeChatId}
          user={user}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          onSelectChat={handleSelectChat}
          onNewChat={handleNewChat}
          onLoginClick={() => setAuthOpen(true)}
          onLogout={handleLogout}
          onRenameChat={handleRenameChat}
          onDeleteChat={handleDeleteChat}
          onTogglePin={handleTogglePin}
        />
        <ChatArea
          chat={activeChat}
          messages={activeMessages}
          isLoading={isLoading}
          onSendMessage={handleSendMessage}
          onMenuOpen={() => setSidebarOpen(true)}
        />
      </div>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} onAuth={handleAuth} />
    </div>
  )
}
