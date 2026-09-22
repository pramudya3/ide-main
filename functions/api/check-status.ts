interface Env {
  MIDTRANS_SERVER_KEY?: string
  MIDTRANS_IS_PRODUCTION?: string
}

export const onRequestGet = async (context: { env: Env; request: Request }) => {
  try {
    const url = new URL(context.request.url)
    const orderId = url.searchParams.get('order_id')

    if (!orderId) {
      return new Response(
        JSON.stringify({ error: 'order_id diperlukan' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      )
    }

    const serverKey = context.env.MIDTRANS_SERVER_KEY || ''
    const isProd = context.env.MIDTRANS_IS_PRODUCTION === 'true'

    if (!serverKey) {
      return new Response(
        JSON.stringify({ error: 'MIDTRANS_SERVER_KEY belum dikonfigurasi.' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      )
    }

    const baseApiUrl = isProd ? 'https://api.midtrans.com' : 'https://api.sandbox.midtrans.com'
    const authHeader = `Basic ${btoa(`${serverKey}:`)}`

    const statusResponse = await fetch(`${baseApiUrl}/v2/${encodeURIComponent(orderId)}/status`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        Authorization: authHeader
      }
    })

    const statusResult = await statusResponse.json()
    return new Response(JSON.stringify(statusResult), {
      status: statusResponse.status,
      headers: { 'Content-Type': 'application/json' }
    })
  } catch (err: unknown) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Gagal mengecek status pembayaran' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
}
