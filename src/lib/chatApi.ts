import type { Message } from '@/types'

/**
 * Sizin modelinizin HTTP API'sine sohbet çağrısı.
 *
 * .env içinde VITE_MODEL_API_URL tanımlıyken: gerçek API kullanılır.
 * Tanımlı değilken: mock cevap döner — frontend tek başına geliştirilebilir.
 *
 * Beklenen API kontratı (sizin model API'si bu şekilde response dönsün):
 *   POST {VITE_MODEL_API_URL}/chat
 *   Body: { messages: [{ role: 'user'|'assistant', content: string }, ...] }
 *   Response: { reply: string }
 *
 * Sizin gerçek API kontratınız farklıysa sadece bu fonksiyonu güncellemeniz yeterli.
 */
export async function sendChatRequest(history: Message[]): Promise<string> {
  const apiUrl = import.meta.env.VITE_MODEL_API_URL

  // Mock mod — geliştirme için
  if (!apiUrl) {
    await new Promise((r) => setTimeout(r, 800 + Math.random() * 800))
    const lastUser = [...history].reverse().find((m) => m.role === 'user')
    return `(Mock cevap) "${lastUser?.content ?? '...'}" hakkında bir yanıt. Gerçek modele bağlanmak için .env içine VITE_MODEL_API_URL ekleyin.`
  }

  // Gerçek API çağrısı
  const response = await fetch(`${apiUrl}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      messages: history.map(({ role, content }) => ({ role, content })),
    }),
  })

  if (!response.ok) {
    throw new Error(`Model API error: ${response.status}`)
  }

  const data = await response.json()
  return data.reply ?? ''
}
