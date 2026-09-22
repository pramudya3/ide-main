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

export const signInWithGoogle = async () => {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase belum dikonfigurasi. Periksa file .env Anda.')
  }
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
