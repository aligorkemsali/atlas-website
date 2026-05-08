import { useEffect, useState } from 'react'
import type { User } from '@/types'
import { CloseIcon, LockIcon, MailIcon, UserIcon } from './icons'

interface AuthModalProps {
  open: boolean
  onClose: () => void
  onAuth: (user: User) => void
}

type Mode = 'login' | 'signup'

/**
 * Login/Signup modal.
 * Şu an sadece UI — submit edildiğinde sahte bir user objesiyle onAuth çağırıyor.
 * Backend gelince bu fonksiyon Supabase çağrısına bağlanacak.
 */
export default function AuthModal({ open, onClose, onAuth }: AuthModalProps) {
  const [mode, setMode] = useState<Mode>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  // Modal açıldığında body scroll'u kilitle
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = ''
      }
    }
  }, [open])

  // ESC ile kapat
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    // Basit client-side validasyon
    if (!email.includes('@')) {
      setError('Geçerli bir e-posta gir.')
      return
    }
    if (password.length < 6) {
      setError('Şifre en az 6 karakter olmalı.')
      return
    }
    if (mode === 'signup' && name.trim().length < 2) {
      setError('İsim en az 2 karakter olmalı.')
      return
    }

    setSubmitting(true)
    // Sahte gecikme — gerçekçi hissetmesi için
    await new Promise((r) => setTimeout(r, 600))

    // TODO: Supabase entegrasyonu burada olacak
    onAuth({
      id: crypto.randomUUID(),
      email,
      name: mode === 'signup' ? name : email.split('@')[0],
    })

    setSubmitting(false)
    // Form'u temizle
    setName('')
    setEmail('')
    setPassword('')
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 animate-fade-in"
      onClick={onClose}
    >
      {/* Karartılmış arkaplan */}
      <div className="absolute inset-0 bg-atlas-void/70 backdrop-blur-sm" />

      {/* Modal */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md overflow-hidden rounded-2xl border border-atlas-lavender/20 bg-atlas-deep/90 shadow-2xl backdrop-blur-2xl"
      >
        {/* Üst dekoratif gradient çizgi */}
        <div className="h-px bg-gradient-to-r from-transparent via-atlas-lavender/60 to-transparent" />

        {/* Kapatma butonu */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full text-atlas-mist/60 transition-colors hover:bg-atlas-violet/20 hover:text-atlas-glow"
          aria-label="Kapat"
        >
          <CloseIcon size={16} />
        </button>

        <div className="px-8 py-9">
          {/* Başlık */}
          <div className="mb-7 text-center">
            <div className="font-display text-[10px] tracking-[0.4em] text-atlas-lavender/70">
              ATLAS
            </div>
            <h2 className="mt-2 font-display text-3xl font-medium text-atlas-star">
              {mode === 'login' ? 'Tekrar hoş geldin' : 'Yıldızlara katıl'}
            </h2>
            <p className="mt-2 text-sm text-atlas-mist/70">
              {mode === 'login'
                ? 'Sohbetlerine devam etmek için giriş yap'
                : 'Yeni bir hesap oluşturarak başla'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === 'signup' && (
              <AuthInput
                icon={<UserIcon size={16} />}
                type="text"
                placeholder="İsmin"
                value={name}
                onChange={setName}
                autoComplete="name"
              />
            )}
            <AuthInput
              icon={<MailIcon size={16} />}
              type="email"
              placeholder="E-posta"
              value={email}
              onChange={setEmail}
              autoComplete="email"
            />
            <AuthInput
              icon={<LockIcon size={16} />}
              type="password"
              placeholder="Şifre"
              value={password}
              onChange={setPassword}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            />

            {error && (
              <div className="rounded-md border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 flex w-full items-center justify-center rounded-lg bg-gradient-to-br from-atlas-violet to-atlas-twilight py-3 text-sm font-medium text-atlas-star transition-all hover:from-atlas-lavender hover:to-atlas-violet disabled:opacity-50"
            >
              {submitting
                ? 'Bir saniye...'
                : mode === 'login'
                  ? 'Giriş yap'
                  : 'Hesap oluştur'}
            </button>
          </form>

          {/* Mod değiştirme */}
          <div className="mt-6 text-center text-sm text-atlas-mist/60">
            {mode === 'login' ? 'Hesabın yok mu?' : 'Zaten bir hesabın var mı?'}{' '}
            <button
              type="button"
              onClick={() => {
                setMode((m) => (m === 'login' ? 'signup' : 'login'))
                setError(null)
              }}
              className="font-medium text-atlas-lavender transition-colors hover:text-atlas-star"
            >
              {mode === 'login' ? 'Kayıt ol' : 'Giriş yap'}
            </button>
          </div>

          {/* Notu */}
          <div className="mt-6 border-t border-atlas-lavender/10 pt-4 text-center text-[11px] text-atlas-mist/40">
            Yakında okul e-postanla giriş yapabileceksin
          </div>
        </div>
      </div>
    </div>
  )
}

function AuthInput({
  icon,
  type,
  placeholder,
  value,
  onChange,
  autoComplete,
}: {
  icon: React.ReactNode
  type: string
  placeholder: string
  value: string
  onChange: (v: string) => void
  autoComplete?: string
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-atlas-lavender/20 bg-atlas-night/60 px-4 py-3 transition-colors focus-within:border-atlas-lavender/50">
      <span className="text-atlas-mist/50">{icon}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="flex-1 bg-transparent text-sm text-atlas-glow placeholder:text-atlas-mist/40 focus:outline-none"
      />
    </div>
  )
}
