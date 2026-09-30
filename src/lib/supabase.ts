import { createClient } from '@supabase/supabase-js'
import type { SupabaseClient } from '@supabase/supabase-js'
import type { Child, ChildTombstone, CloudData, PlayRecord } from './types'
import { isoToday } from './child'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

export interface UserProfile {
  id: string
  email?: string
  full_name?: string
  avatar_url?: string
  is_pro?: boolean
}

export const withTimeout = <T>(task: Promise<T>, ms = 15000): Promise<T> =>
  Promise.race([
    task,
    new Promise<T>((_, reject) => setTimeout(() => reject(new Error('Jaringan lambat, coba lagi.')), ms))
  ])

const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || ''

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: {
            client_id: string
            callback: (response: { credential?: string }) => void
            auto_select?: boolean
            cancel_on_tap_outside?: boolean
          }) => void
          prompt: (momentListener?: (moment: {
            isNotDisplayed: () => string
            isSkippedMoment: () => string
            isDismissedMoment: () => string
            getNotDisplayedReason: () => string
            getSkippedReason: () => string
            getDismissedReason: () => string
          }) => void) => void
          renderButton: (parent: HTMLElement, options: Record<string, unknown>) => void
        }
      }
    }
  }
}

const clientOrThrow = (): SupabaseClient => {
  if (!supabase) throw new Error('Supabase belum dikonfigurasi.')
  return supabase
}

const waitForGoogleId = async (ms = 3000): Promise<boolean> => {
  const start = Date.now()
  while (Date.now() - start < ms) {
    if (window.google?.accounts?.id) return true
    await new Promise((resolve) => setTimeout(resolve, 50))
  }
  return Boolean(window.google?.accounts?.id)
}

export const signInWithGoogle = async (): Promise<void> => {
  const client = clientOrThrow()
  if (googleClientId) {
    const ready = await waitForGoogleId()
    if (ready && window.google?.accounts?.id) {
      const idToken = await new Promise<string>((resolve, reject) => {
        try {
          window.google!.accounts.id.initialize({
            client_id: googleClientId,
            cancel_on_tap_outside: true,
            callback: (response) => {
              if (response.credential) resolve(response.credential)
              else reject(new Error('Gagal mendapatkan kredensial Google.'))
            }
          })
          const buttonContainer = document.createElement('div')
          buttonContainer.style.position = 'fixed'
          buttonContainer.style.top = '-9999px'
          buttonContainer.style.left = '-9999px'
          buttonContainer.style.opacity = '0'
          document.body.appendChild(buttonContainer)
          window.google!.accounts.id.renderButton(buttonContainer, { type: 'standard', theme: 'outline', size: 'large' })
          const innerButton = buttonContainer.querySelector('div[role="button"]') as HTMLButtonElement | null
          if (innerButton) {
            innerButton.click()
            setTimeout(() => {
              try { document.body.removeChild(buttonContainer) } catch {}
            }, 1000)
          } else {
            window.google!.accounts.id.prompt((notification) => {
              if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
                reject(new Error('Dialog Google ditutup atau diblokir.'))
              }
            })
          }
        } catch (error) {
          reject(error)
        }
      })
      const { error } = await client.auth.signInWithIdToken({ provider: 'google', token: idToken })
      if (error) throw error
      return
    }
  }
  const { error } = await client.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: window.location.origin }
  })
  if (error) throw error
}

export const signOut = async (): Promise<void> => {
  if (!supabase) return
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export const getCurrentUserId = async (): Promise<string | null> => {
  if (!supabase) return null
  try {
    const { data } = await supabase.auth.getSession()
    return data.session?.user.id ?? null
  } catch {
    return null
  }
}

export const fetchProfileProStatus = async (userId: string): Promise<boolean> => {
  if (!supabase || !userId) return false
  try {
    const { data, error } = await supabase.from('profiles').select('is_pro').eq('id', userId).maybeSingle()
    if (error || !data) return false
    return Boolean(data.is_pro)
  } catch {
    return false
  }
}

export const recordPaymentSuccess = async (paymentData: {
  userId: string
  orderId: string
  grossAmount: number
  paymentType: string
  transactionStatus: string
  settlementTime?: string
}): Promise<void> => {
  if (!supabase) return
  const payment = await supabase.from('payments').upsert({
    user_id: paymentData.userId,
    order_id: paymentData.orderId,
    gross_amount: paymentData.grossAmount,
    payment_type: paymentData.paymentType,
    transaction_status: paymentData.transactionStatus,
    settlement_time: paymentData.settlementTime || new Date().toISOString()
  })
  if (payment.error) throw payment.error
  const profile = await supabase.from('profiles').upsert({
    id: paymentData.userId,
    is_pro: true,
    updated_at: new Date().toISOString()
  })
  if (profile.error) throw profile.error
}

export const ensureProProfile = async (userId: string): Promise<void> => {
  const client = clientOrThrow()
  if (!userId) return
  const { error } = await client.from('profiles').upsert({
    id: userId,
    is_pro: true,
    updated_at: new Date().toISOString()
  })
  if (error) throw error
}

const childFromRow = (row: Record<string, unknown>): Child => ({
  id: String(row.id),
  name: String(row.name),
  bucket: row.bucket as Child['bucket'],
  birthDate: row.birth_date ? String(row.birth_date) : undefined,
  defaultDuration: row.default_duration ? String(row.default_duration) : undefined,
  items: Array.isArray(row.items) ? row.items.map(String) : undefined,
  updatedAt: row.updated_at ? String(row.updated_at) : undefined
})

const historyFromRow = (row: Record<string, unknown>): PlayRecord => ({
  id: String(row.id),
  createdAt: row.played_at ? String(row.played_at) : undefined,
  date: row.played_at ? String(row.played_at).slice(0, 10) : isoToday(),
  activityId: String(row.activity_id),
  childId: row.child_id === 'default' ? undefined : String(row.child_id),
  mood: row.notes ? String(row.notes) : undefined,
  behaviors: Array.isArray(row.behaviors) ? row.behaviors.map(String) : undefined
})

const tombstoneFromRow = (row: Record<string, unknown>): ChildTombstone => ({
  id: String(row.id),
  deletedAt: String(row.deleted_at)
})

const requireUserId = (userId: string): void => {
  if (!userId) throw new Error('Akun belum tersedia.')
}

export const upsertChildToCloud = async (userId: string, child: Child): Promise<void> => {
  const client = clientOrThrow()
  requireUserId(userId)
  const { error } = await client.from('children').upsert({
    id: child.id,
    user_id: userId,
    name: child.name,
    bucket: child.bucket,
    birth_date: child.birthDate || null,
    default_duration: child.defaultDuration || null,
    items: Array.isArray(child.items) ? child.items : [],
    updated_at: child.updatedAt || new Date().toISOString(),
    deleted_at: null
  })
  if (error) throw error
}

export const markChildDeletedToCloud = async (userId: string, childId: string, deletedAt: string): Promise<void> => {
  const client = clientOrThrow()
  requireUserId(userId)
  if (!childId) return
  const child = await client.from('children').update({ deleted_at: deletedAt }).eq('user_id', userId).eq('id', childId)
  if (child.error) throw child.error
  const history = await client.from('play_history').delete().eq('user_id', userId).eq('child_id', childId)
  if (history.error) throw history.error
}

export const deleteChildHistoryFromCloud = async (userId: string, childId: string): Promise<void> => {
  const client = clientOrThrow()
  requireUserId(userId)
  if (!childId) return
  const { error } = await client.from('play_history').delete().eq('user_id', userId).eq('child_id', childId)
  if (error) throw error
}

export const upsertPlayHistoryToCloud = async (userId: string, record: PlayRecord): Promise<void> => {
  const client = clientOrThrow()
  requireUserId(userId)
  const id = record.id || `${record.date}-${record.activityId}-${record.childId || 'default'}-${record.createdAt || 'legacy'}`
  const { error } = await client.from('play_history').upsert({
    id,
    user_id: userId,
    child_id: record.childId || 'default',
    activity_id: record.activityId,
    played_at: record.createdAt || `${record.date}T12:00:00.000Z`,
    stars: null,
    notes: record.mood || null,
    behaviors: Array.isArray(record.behaviors) ? record.behaviors : []
  })
  if (error) throw error
}

export const pushChildrenToCloud = async (userId: string, children: Child[]): Promise<void> => {
  for (const child of children) await upsertChildToCloud(userId, child)
}

export const pushPlayHistoryToCloud = async (userId: string, history: PlayRecord[]): Promise<void> => {
  for (const record of history) await upsertPlayHistoryToCloud(userId, record)
}

export const pullCloudData = async (userId: string): Promise<CloudData | null> => {
  const client = clientOrThrow()
  requireUserId(userId)
  const [childrenResult, historyResult, profileResult] = await Promise.all([
    client.from('children').select('*').eq('user_id', userId).order('updated_at', { ascending: true }),
    client.from('play_history').select('*').eq('user_id', userId).order('played_at', { ascending: true }),
    client.from('profiles').select('is_pro').eq('id', userId).maybeSingle()
  ])
  if (childrenResult.error || historyResult.error || profileResult.error) return null
  const childRows = (Array.isArray(childrenResult.data) ? childrenResult.data : []) as Record<string, unknown>[]
  const historyRows = (Array.isArray(historyResult.data) ? historyResult.data : []) as Record<string, unknown>[]
  const tombstones = childRows
    .filter((row) => row.deleted_at)
    .map(tombstoneFromRow)
  const children = childRows
    .filter((row) => !row.deleted_at)
    .map(childFromRow)
    .filter((child) => Boolean(child.id && child.name && child.bucket))
  const history = historyRows.map(historyFromRow)
  return {
    children,
    history,
    tombstones,
    isPro: Boolean(profileResult.data?.is_pro)
  }
}

export const deleteCloudDataForUser = async (userId: string): Promise<void> => {
  const client = clientOrThrow()
  requireUserId(userId)
  const tables: Array<{ table: string; column: string }> = [
    { table: 'play_history', column: 'user_id' },
    { table: 'children', column: 'user_id' },
    { table: 'payments', column: 'user_id' }
  ]
  for (const { table, column } of tables) {
    const { error } = await client.from(table).delete().eq(column, userId)
    if (error) throw error
  }
  const { error } = await client.from('profiles').upsert({
    id: userId,
    is_pro: false,
    updated_at: new Date().toISOString()
  })
  if (error) throw error
}
