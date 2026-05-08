import { createClient } from '@supabase/supabase-js'

/**
 * Supabase client.
 *
 * .env içine eklenecek değişkenler:
 *   VITE_SUPABASE_URL=https://xxxxx.supabase.co
 *   VITE_SUPABASE_ANON_KEY=eyJhbGc...
 *
 * Henüz tanımlanmamışsa client null kalır, uygulama auth olmadan çalışır.
 */
const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = url && anonKey ? createClient(url, anonKey) : null

export const isSupabaseConfigured = supabase !== null
