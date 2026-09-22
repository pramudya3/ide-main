interface Env {
  MIDTRANS_SERVER_KEY?: string
  MIDTRANS_IS_PRODUCTION?: string
}

export const onRequestPost = async (context: { env: Env; request: Request }) => {
  try {
    const isProd = context.env.MIDTRANS_IS_PRODUCTION === 'true'
    if (isProd) {
      return new Response(
        JSON.stringify({ error: 'Simulasi hanya tersedia pada mode sandbox.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      )
    }

    const body: any = await context.request.json().catch(() => ({}))
    const deeplink = body.deeplink_url
    const qrUrl = body.qr_url

    if (!deeplink && !qrUrl) {
      return new Response(
        JSON.stringify({ error: 'deeplink_url atau qr_url diperlukan untuk simulasi' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      )
    }

    let success = false

    // Cara 1: Deeplink simulator GoPay / QRIS Midtrans
    if (deeplink) {
      try {
        const getRes = await fetch(deeplink)
        const text = await getRes.text()
        const orderDetailMatch = text.match(/name="orderDetail" type="hidden" value="([\s\S]*?)">/)
        if (orderDetailMatch) {
          const orderDetail = orderDetailMatch[1].replace(/&quot;/g, '"')
          const params = new URLSearchParams()
          params.append('orderDetail', orderDetail)
          params.append('callbackUrl', '')

          const payRes = await fetch('https://simulator.sandbox.midtrans.com/v2/deeplink/payment', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: params.toString()
          })

          if (payRes.ok) {
            success = true
          }
        }
      } catch {
        // Coba fallback cara QR code
      }
    }

    // Cara 2: Fallback QRIS simulator Midtrans via qrCodeUrl
    if (!success && qrUrl) {
      try {
        const params = new URLSearchParams()
        params.append('qrCodeUrl', qrUrl)
        const qrRes = await fetch('https://simulator.sandbox.midtrans.com/qris/payment', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          },
          body: params.toString()
        })
        if (qrRes.ok) {
          success = true
        }
      } catch {
        // ignore
      }
    }

    if (!success) {
      return new Response(
        JSON.stringify({ error: 'Gagal menyimulasikan pembayaran pada Midtrans Simulator' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      )
    }

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    )
  } catch (err: unknown) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Gagal memproses simulasi' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
}
