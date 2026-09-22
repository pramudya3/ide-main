import { createClient } from '@supabase/supabase-js'
import type { SupabaseClient } from '@supabase/supabase-js'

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
            isNotDisplayed: () => boolean
            isSkippedMoment: () => boolean
            isDismissedMoment: () => boolean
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

const waitForGoogleId = async (ms = 3000): Promise<boolean> => {
  const start = Date.now()
  while (Date.now() - start < ms) {
    if (window.google?.accounts?.id) return true
    await new Promise((r) => setTimeout(r, 50))
  }
  return Boolean(window.google?.accounts?.id)
}

export const signInWithGoogle = async () => {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase belum dikonfigurasi. Periksa file .env Anda.')
  }

  // Jika Google Client ID tersedia, gunakan Google Sign-In Direct (signInWithIdToken)
  if (googleClientId) {
    const ready = await waitForGoogleId()
    if (ready && window.google?.accounts?.id) {
      const idToken = await new Promise<string>((resolve, reject) => {
        try {
          window.google!.accounts.id.initialize({
            client_id: googleClientId,
            cancel_on_tap_outside: true,
            callback: (res) => {
              if (res.credential) {
                resolve(res.credential)
              } else {
                reject(new Error('Gagal mendapatkan kredensial Google.'))
              }
            }
          })

          // Buat invisible container untuk memicu dialog resmi Google
          const btnContainer = document.createElement('div')
          btnContainer.style.position = 'fixed'
          btnContainer.style.top = '-9999px'
          btnContainer.style.left = '-9999px'
          btnContainer.style.opacity = '0'
          document.body.appendChild(btnContainer)

          window.google!.accounts.id.renderButton(btnContainer, {
            type: 'standard',
            theme: 'outline',
            size: 'large'
          })

          const innerBtn = btnContainer.querySelector('div[role="button"]') as HTMLElement | null
          if (innerBtn) {
            innerBtn.click()
            setTimeout(() => {
              try {
                document.body.removeChild(btnContainer)
              } catch {}
            }, 1000)
          } else {
            // Fallback ke prompt Google One Tap
            window.google!.accounts.id.prompt((notification) => {
              if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
                reject(new Error('Dialog Google ditutup atau diblokir.'))
              }
            })
          }
        } catch (err) {
          reject(err)
        }
      })

      const { error } = await supabase.auth.signInWithIdToken({
        provider: 'google',
        token: idToken
      })
      if (error) throw error
      return
    }
  }

  // Fallback ke OAuth standar jika client id belum siap
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: window.location.origin
    }
  })
  if (error) throw error
}

export const signOut = async () => {
  if (!isSupabaseConfigured || !supabase) return
  await supabase.auth.signOut()
}

export const getCurrentUserId = async (): Promise<string | null> => {
  if (!isSupabaseConfigured || !supabase) return null
  try {
    const { data } = await supabase.auth.getSession()
    return data.session?.user?.id ?? null
  } catch {
    return null
  }
}

export const fetchProfileProStatus = async (userId: string): Promise<boolean> => {

  if (!isSupabaseConfigured || !supabase || !userId) return false
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('is_pro')
      .eq('id', userId)
      .maybeSingle()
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
}) => {
  if (!isSupabaseConfigured || !supabase) return
  try {
    // 1. Simpan riwayat transaksi
    await supabase.from('payments').upsert({
      user_id: paymentData.userId,
      order_id: paymentData.orderId,
      gross_amount: paymentData.grossAmount,
      payment_type: paymentData.paymentType,
      transaction_status: paymentData.transactionStatus,
      settlement_time: paymentData.settlementTime || new Date().toISOString()
    })

    // 2. Tandai akun sebagai Pro
    await supabase.from('profiles').upsert({
      id: paymentData.userId,
      is_pro: true,
      updated_at: new Date().toISOString()
    })
  } catch (err) {
    console.error('Gagal mencatat pembayaran ke Supabase:', err)
  }
}

// 3. Sinkronisasi Data Anak ke Cloud
export const ensureProProfile = async (userId: string): Promise<void> => {
  if (!isSupabaseConfigured || !supabase || !userId) return
  try {
    await supabase.from('profiles').upsert({
      id: userId,
      is_pro: true,
      updated_at: new Date().toISOString()
    })
  } catch (err) {
    console.error('Gagal menyinkronkan status Pro ke Supabase:', err)
  }
}

export const pushChildrenToCloud = async (userId: string, children: any[]) => {
  if (!isSupabaseConfigured || !supabase || !userId) return
  try {
    const payload = children.map((c) => ({
      id: c.id,
      user_id: userId,
      name: c.name,
      bucket: c.bucket,
      birth_date: c.birthDate || null,
      default_duration: c.defaultDuration || null,
      items: Array.isArray(c.items) ? c.items : [],
      updated_at: new Date().toISOString()
    }))
    if (payload.length) {
      await supabase.from('children').upsert(payload)
    }
    const { data: existing } = await supabase.from('children').select('id').eq('user_id', userId)
    const stale = (Array.isArray(existing) ? existing : [])
      .map((r) => r.id)
      .filter((id) => !children.some((c) => c.id === id))
    if (stale.length) {
      await supabase.from('children').delete().eq('user_id', userId).in('id', stale)
    }
  } catch (err) {
    console.error('Gagal menyinkronkan data anak ke Supabase:', err)
  }
}

export const deleteChildHistoryFromCloud = async (userId: string, childId: string) => {  if (!isSupabaseConfigured || !supabase || !userId || !childId) return
  try {
    await supabase.from('play_history').delete().eq('user_id', userId).eq('child_id', childId)
  } catch (err) {
    console.error('Gagal menghapus riwayat anak di Supabase:', err)
  }
}

// 4. Sinkronisasi Riwayat Bermain ke Cloud
export const pushPlayHistoryToCloud = async (userId: string, history: any[]) => {
  if (!isSupabaseConfigured || !supabase || !userId || !history.length) return
  try {
    const payload = history.map((r, i) => ({
      id: `${r.date}-${r.activityId}-${r.childId || 'default'}-${i}`,
      user_id: userId,
      child_id: r.childId || 'default',
      activity_id: r.activityId,
      played_at: `${r.date}T12:00:00Z`,
      stars: r.stars || null,
      notes: r.mood || null
    }))
    await supabase.from('play_history').upsert(payload)
  } catch (err) {
    console.error('Gagal menyinkronkan riwayat bermain ke Supabase:', err)
  }
}

// 5. Tarik Data Cloud saat Login di Perangkat Baru
export const pullCloudData = async (userId: string) => {
  if (!isSupabaseConfigured || !supabase || !userId) return null
  try {
    const [childrenRes, historyRes, profileRes] = await Promise.all([
      supabase.from('children').select('*').eq('user_id', userId),
      supabase.from('play_history').select('*').eq('user_id', userId),
      supabase.from('profiles').select('is_pro').eq('id', userId).maybeSingle()
    ])

    const cloudChildren = Array.isArray(childrenRes.data)
      ? childrenRes.data.map((row) => ({
          id: row.id,
          name: row.name,
          bucket: row.bucket,
          birthDate: row.birth_date || undefined,
          defaultDuration: row.default_duration || undefined,
          items: Array.isArray(row.items) ? row.items : undefined
        }))
      : []

    const cloudHistory = Array.isArray(historyRes.data)
      ? historyRes.data.map((row) => ({
          date: row.played_at ? row.played_at.slice(0, 10) : new Date().toISOString().slice(0, 10),
          activityId: row.activity_id,
          childId: row.child_id === 'default' ? undefined : row.child_id,
          mood: row.notes || undefined
        }))
      : []

    const isPro = Boolean(profileRes.data?.is_pro)

    return {
      children: cloudChildren,
      history: cloudHistory,
      isPro
    }
  } catch (err) {
    console.error('Gagal mengambil data dari Supabase:', err)
    return null
  }
}

export const deleteCloudDataForUser = async (userId: string): Promise<void> => {
  if (!isSupabaseConfigured || !supabase || !userId) {
    throw new Error('Sinkronisasi cloud belum dikonfigurasi.')
  }
  const tables: Array<{ table: string; column: string }> = [
    { table: 'play_history', column: 'user_id' },
    { table: 'children', column: 'user_id' },
    { table: 'payments', column: 'user_id' }
  ]
  for (const { table, column } of tables) {
    const { error } = await supabase.from(table).delete().eq(column, userId)
    if (error) throw error
  }
  const { error } = await supabase.from('profiles').upsert({
    id: userId,
    is_pro: false,
    updated_at: new Date().toISOString()
  })
  if (error) throw error
}
