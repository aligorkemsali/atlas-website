import { useEffect, useRef, useState } from 'react'
import type { Chat, Message } from '@/types'
import { MenuIcon, SendIcon } from './icons'

interface ChatAreaProps {
  chat: Chat | null
  messages: Message[]
  isLoading: boolean
  onSendMessage: (content: string) => void
  onMenuOpen: () => void
}

export default function ChatArea({
  chat,
  messages,
  isLoading,
  onSendMessage,
  onMenuOpen,
}: ChatAreaProps) {
  const [input, setInput] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Yeni mesaj geldiğinde otomatik en alta kaydır
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, isLoading])

  // Textarea'yı içeriğe göre büyüt
  useEffect(() => {
    const ta = textareaRef.current
    if (!ta) return
    ta.style.height = 'auto'
    ta.style.height = `${Math.min(ta.scrollHeight, 160)}px`
  }, [input])

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault()
    const trimmed = input.trim()
    if (!trimmed || isLoading) return
    onSendMessage(trimmed)
    setInput('')
  }

  return (
    <main className="relative z-10 flex h-full flex-1 flex-col px-4 py-4 sm:px-6 md:px-8 md:py-7">
      {/* Üst bar */}
      <div className="mb-4 flex items-center gap-3 md:mb-6">
        {/* Mobile hamburger */}
        <button
          onClick={onMenuOpen}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-atlas-lavender/20 text-atlas-mist hover:bg-atlas-violet/20 hover:text-atlas-glow md:hidden"
          aria-label="Menüyü aç"
        >
          <MenuIcon size={18} />
        </button>

        <div className="min-w-0 flex-1">
          <div className="font-display text-[10px] tracking-[0.3em] text-atlas-lavender/70 sm:text-xs">
            KONUŞMA
          </div>
          <div className="mt-0.5 truncate font-display text-xl text-atlas-star sm:text-2xl">
            {chat?.title ?? 'Yeni sohbet'}
          </div>
        </div>
      </div>

      {/* Mesaj listesi */}
      <div ref={scrollRef} className="atlas-scroll flex-1 space-y-4 overflow-y-auto pr-1 sm:pr-2">
        {messages.length === 0 && !isLoading ? (
          <EmptyState />
        ) : (
          messages.map((m) => <MessageBubble key={m.id} message={m} />)
        )}
        {isLoading && <TypingIndicator />}
      </div>

      {/* Mesaj giriş kutusu */}
      <form
        onSubmit={handleSubmit}
        className="mt-4 flex items-end gap-2 rounded-3xl border border-atlas-lavender/20 bg-atlas-night/60 py-1.5 pl-4 pr-1.5 backdrop-blur-md focus-within:border-atlas-lavender/40 sm:mt-5 sm:pl-5"
      >
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              handleSubmit()
            }
          }}
          placeholder="ATLAS'a bir şey sor..."
          rows={1}
          className="atlas-scroll flex-1 resize-none bg-transparent py-2.5 text-sm text-atlas-glow placeholder:text-atlas-mist/40 focus:outline-none"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-atlas-violet to-atlas-twilight text-atlas-star transition-all hover:from-atlas-lavender hover:to-atlas-violet disabled:opacity-40"
          aria-label="Gönder"
        >
          <SendIcon size={14} />
        </button>
      </form>
    </main>
  )
}

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === 'user'
  return (
    <div className={`flex animate-fade-in ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[75%] ${
          isUser
            ? 'rounded-br-sm border border-atlas-lavender/20 bg-atlas-violet/30 text-atlas-star'
            : 'rounded-bl-sm border border-atlas-lavender/10 bg-atlas-deep/50 text-atlas-glow'
        }`}
      >
        {message.content}
      </div>
    </div>
  )
}

function TypingIndicator() {
  return (
    <div className="flex animate-fade-in justify-start">
      <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-atlas-lavender/10 bg-atlas-deep/50 px-4 py-3">
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-atlas-lavender [animation-delay:-0.3s]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-atlas-lavender [animation-delay:-0.15s]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-atlas-lavender" />
      </div>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex h-full flex-col items-center justify-center px-4 text-center">
      <div className="font-display text-2xl text-atlas-star/80 sm:text-3xl">
        Gökyüzünü taşımaya hazırım.
      </div>
      <div className="mt-2 text-xs text-atlas-mist/60 sm:text-sm">
        Sohbete başlamak için bir mesaj yaz.
      </div>
    </div>
  )
}
