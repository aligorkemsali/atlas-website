# ATLAS

> _Carry the sky._ — Mitolojik titanın adıyla, kendi LLM modelimizi konuştuğumuz sohbet uygulaması.

## Stack

- **Vite + React + TypeScript + Tailwind CSS** — frontend
- **Supabase** — auth + PostgreSQL (chat persistence için, Adım 2'de eklenecek)
- **Kendi modelimiz** — HTTP REST API üzerinden sohbet yanıtları

## Kurulum

```bash
npm install
cp .env.example .env
npm run dev
```

`.env` dosyası boş bırakılırsa uygulama mock cevaplarla çalışır — UI'ı tek başına test edebilirsin.

## Klasör yapısı

```
src/
  components/   UI bileşenleri (Sidebar, ChatArea, vs.)
  lib/          Supabase client, API çağrıları
  hooks/        Özel React hook'ları (sonradan)
  types/        TypeScript tipleri
  styles/       Global CSS
  App.tsx       Ana state yönetimi
  main.tsx      Giriş noktası
```

## Yol haritası

- [x] Adım 1: Frontend iskelet + tema + mock chat
- [ ] Adım 2: Supabase kurulumu + veritabanı şeması
- [ ] Adım 3: Auth flow (login/signup)
- [ ] Adım 4: Chat persistence (geçmişi DB'den oku/yaz)
- [ ] Adım 5: Kendi modelimizin API'sine bağlantı
- [ ] Adım 6: Polish, animasyonlar, deploy

## Tema

Renkler `tailwind.config.js` içinde `atlas.*` namespace'i altında. Soft dark purple paleti — atmosferik, gece, yıldızlı.
