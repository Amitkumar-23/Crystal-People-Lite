import { createClient } from '@supabase/supabase-js'
const url = import.meta.env.VITE_SUPABASE_URL, key = import.meta.env.VITE_SUPABASE_ANON_KEY
const client = url && key ? createClient(url, key) : null
export const session = () => { try { return JSON.parse(localStorage.getItem('cp_session')) } catch { return null } }
export async function api(action, body = {}) {
  if (!client) throw new Error('Supabase is not configured. Set the VITE_ variables from .env.example.')
  const { data, error } = await client.functions.invoke('api', { body: { action, token: session()?.token, ...body } })
  if (!error) return data
  const info = await error.context?.json?.().catch(() => null)
  if (error.context?.status === 401 && action !== 'login') { localStorage.removeItem('cp_session'); location.assign('/login') }
  throw new Error(info?.error || 'Could not reach the server. Try again.')
}
