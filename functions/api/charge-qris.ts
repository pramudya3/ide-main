interface Env {
  MIDTRANS_SERVER_KEY?: string
  MIDTRANS_IS_PRODUCTION?: string
  VITE_PRO_PRICE?: string
}

export const onRequestPost = async (context: { env: Env; request: Request }) => {
  try {
    const serverKey = context.env.MIDTRANS_SERVER_KEY || ''
    const isProd = context.env.MIDTRANS_IS_PRODUCTION === 'true'
    const grossAmount = Number(context.env.VITE_PRO_PRICE) || 49000

    if (!serverKey) {
      return new Response(
        JSON.stringify({ error: 'MIDTRANS_SERVER_KEY belum dikonfigurasi.' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      )
    }

    const baseApiUrl = isProd ? 'https://api.midtrans.com' : 'https://api.sandbox.midtrans.com'
    const authHeader = `Basic ${btoa(`${serverKey}:`)}`
    const orderId = `IDEMAIN-${Date.now()}-${Math.floor(Math.random() * 1000)}`

    let qrUrl: string | null = null
    let qrString: string | null = null
    let transactionId: string | null = null
    let transactionStatus: string | null = null
    let deeplinkUrl: string | null = null

    // 1. Coba Core API v2/charge
    const coreResponse = await fetch(`${baseApiUrl}/v2/charge`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: authHeader
      },
      body: JSON.stringify({
        payment_type: 'qris',
        transaction_details: {
          order_id: orderId,
          gross_amount: grossAmount
        },
        item_details: [
          {
            id: 'pro-access',
            price: grossAmount,
            quantity: 1,
            name: 'Ide Main Pro'
          }
        ],
        qris: {
          acquirer: 'gopay'
        }
      })
    })

    const coreResult: any = await coreResponse.json()

    if (coreResponse.ok && (coreResult.status_code === '201' || coreResult.status_code === '200')) {
      const qrAction = Array.isArray(coreResult.actions)
        ? coreResult.actions.find((a: any) => a.name === 'generate-qr-code')
        : null
      qrUrl = qrAction?.url || null
      qrString = coreResult.qr_string || null
      transactionId = coreResult.transaction_id || null
      transactionStatus = coreResult.transaction_status || null
    } else {
      // Fallback via Snap
      const snapBaseUrl = isProd ? 'https://app.midtrans.com' : 'https://app.sandbox.midtrans.com'
      const snapCreateRes = await fetch(`${snapBaseUrl}/snap/v1/transactions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: authHeader
        },
        body: JSON.stringify({
          transaction_details: {
            order_id: orderId,
            gross_amount: grossAmount
          },
          item_details: [
            {
              id: 'pro-access',
              price: grossAmount,
              quantity: 1,
              name: 'Ide Main Pro'
            }
          ],
          enabled_payments: ['gopay', 'qris']
        })
      })

      const snapCreateData: any = await snapCreateRes.json()
      if (!snapCreateRes.ok || !snapCreateData.token) {
        return new Response(
          JSON.stringify({
            error: snapCreateData.error_messages
              ? snapCreateData.error_messages.join(', ')
              : 'Gagal membuat sesi pembayaran.'
          }),
          { status: 500, headers: { 'Content-Type': 'application/json' } }
        )
      }

      const snapChargeRes = await fetch(
        `${snapBaseUrl}/snap/v2/transactions/${snapCreateData.token}/charge`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({ payment_type: 'gopay' })
        }
      )

      const snapChargeData: any = await snapChargeRes.json()
      if (snapChargeData.status_code === '201' || snapChargeData.status_code === '200') {
        qrUrl = snapChargeData.qr_code_url || null
        qrString = snapChargeData.qr_string || null
        transactionId = snapChargeData.transaction_id || null
        transactionStatus = snapChargeData.transaction_status || null
        deeplinkUrl = snapChargeData.deeplink_url || null
      } else {
        return new Response(
          JSON.stringify({ error: snapChargeData.status_message || 'Gagal menyiapkan QRIS.' }),
          { status: 500, headers: { 'Content-Type': 'application/json' } }
        )
      }
    }

    return new Response(
      JSON.stringify({
        order_id: orderId,
        gross_amount: grossAmount,
        qr_url: qrUrl,
        qr_string: qrString,
        transaction_id: transactionId,
        transaction_status: transactionStatus,
        deeplink_url: deeplinkUrl,
        is_sandbox: !isProd
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    )
  } catch (err: unknown) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Gagal membuat QRIS' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
}
