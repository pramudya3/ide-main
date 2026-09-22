import { createClient } from '@supabase/supabase-js'

interface Env {
  MIDTRANS_SERVER_KEY?: string
  MIDTRANS_IS_PRODUCTION?: string
  SUPABASE_URL?: string
  VITE_SUPABASE_URL?: string
  SUPABASE_SERVICE_ROLE_KEY?: string
}

export const onRequestPost = async (context: { env: Env; request: Request }) => {
  try {
    const serverKey = context.env.MIDTRANS_SERVER_KEY || ''
    const isProd = context.env.MIDTRANS_IS_PRODUCTION === 'true'
    const supabaseUrl = context.env.SUPABASE_URL || context.env.VITE_SUPABASE_URL || ''
    const serviceRoleKey = context.env.SUPABASE_SERVICE_ROLE_KEY || ''

    const body: any = await context.request.json()
    const { order_id, transaction_status, gross_amount, payment_type, settlement_time } = body

    if (!order_id) {
      return new Response(JSON.stringify({ error: 'order_id tidak ditemukan' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      })
    }

    // 1. Verifikasi status transaksi langsung ke Midtrans API
    const baseApiUrl = isProd ? 'https://api.midtrans.com' : 'https://api.sandbox.midtrans.com'
    const authHeader = `Basic ${btoa(`${serverKey}:`)}`

    const statusResponse = await fetch(`${baseApiUrl}/v2/${encodeURIComponent(order_id)}/status`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        Authorization: authHeader
      }
    })

    if (!statusResponse.ok) {
      return new Response(JSON.stringify({ error: 'Gagal memverifikasi status ke Midtrans' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      })
    }

    const verifiedData: any = await statusResponse.json()
    const status = verifiedData.transaction_status

    // 2. Jika settlement/capture dan Supabase Service Role Key ada, perbarui data
    if ((status === 'settlement' || status === 'capture') && supabaseUrl && serviceRoleKey) {
      const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey)

      // Cari user_id dari tabel payments atau buat update
      const { data: payment } = await supabaseAdmin
        .from('payments')
        .select('user_id')
        .eq('order_id', order_id)
        .maybeSingle()

      if (payment?.user_id) {
        await Promise.all([
          supabaseAdmin
            .from('payments')
            .update({
              transaction_status: status,
              settlement_time: settlement_time || verifiedData.settlement_time || new Date().toISOString()
            })
            .eq('order_id', order_id),
          supabaseAdmin
            .from('profiles')
            .upsert({
              id: payment.user_id,
              is_pro: true,
              updated_at: new Date().toISOString()
            })
        ])
      }
    }

    return new Response(JSON.stringify({ message: 'Notifikasi berhasil diproses', status }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    })
  } catch (err: unknown) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Error memproses webhook' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
}
