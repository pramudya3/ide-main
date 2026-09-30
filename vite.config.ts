import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

import type { Plugin } from 'vite'
import { loadEnv } from 'vite'

const midtransApiPlugin = (): Plugin => ({
  name: 'midtrans-api',
  configureServer(server) {
    server.middlewares.use(async (req: any, res: any, next: any) => {
      const env = loadEnv(server.config.mode, '.', '')
      const serverKey = env.MIDTRANS_SERVER_KEY || ''
      const isProd = env.MIDTRANS_IS_PRODUCTION === 'true'
      const baseApiUrl = isProd ? 'https://api.midtrans.com' : 'https://api.sandbox.midtrans.com'
      const authHeader = `Basic ${btoa(`${serverKey}:`)}`

      // 1. Charge QRIS Endpoint
      if (req.url === '/api/charge-qris' && req.method === 'POST') {
        let body = ''
        req.on('data', (chunk: any) => {
          body += chunk
        })
        req.on('end', async () => {
          try {
            const orderId = `IDEMAIN-${Date.now()}-${Math.floor(Math.random() * 1000)}`
            const grossAmount = Number(env.VITE_PRO_PRICE) || 49000

            // Coba panggil Core API v2/charge terlebih dahulu
            let qrUrl: string | null = null
            let qrString: string | null = null
            let transactionId: string | null = null
            let transactionStatus: string | null = null
            let deeplinkUrl: string | null = null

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

            const coreResult = await coreResponse.json()

            if (coreResponse.ok && (coreResult.status_code === '201' || coreResult.status_code === '200')) {
              const qrAction = Array.isArray(coreResult.actions) ? coreResult.actions.find((a: any) => a.name === 'generate-qr-code') : null
              qrUrl = qrAction?.url || null
              qrString = coreResult.qr_string || null
              transactionId = coreResult.transaction_id || null
              transactionStatus = coreResult.transaction_status || null
            } else {
              // Jika Core API QRIS belum aktif (misal error 402 di akun baru Midtrans), fallback via Snap transaksi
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

              const snapCreateData = await snapCreateRes.json()

              if (!snapCreateRes.ok || !snapCreateData.token) {
                throw new Error(snapCreateData.error_messages ? snapCreateData.error_messages.join(', ') : 'Gagal membuat sesi pembayaran.')
              }

              // Minta QR code dari transaksi Snap
              const snapChargeRes = await fetch(`${snapBaseUrl}/snap/v2/transactions/${snapCreateData.token}/charge`, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  Accept: 'application/json'
                },
                body: JSON.stringify({
                  payment_type: 'gopay'
                })
              })

              const snapChargeData = await snapChargeRes.json()

              if (snapChargeData.status_code === '201' || snapChargeData.status_code === '200') {
                qrUrl = snapChargeData.qr_code_url || null
                qrString = snapChargeData.qr_string || null
                transactionId = snapChargeData.transaction_id || null
                transactionStatus = snapChargeData.transaction_status || null
                deeplinkUrl = snapChargeData.deeplink_url || null
              } else {
                throw new Error(snapChargeData.status_message || 'Gagal menyiapkan QRIS.')
              }
            }

            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json')
            res.end(
              JSON.stringify({
                order_id: orderId,
                gross_amount: grossAmount,
                qr_url: qrUrl,
                qr_string: qrString,
                transaction_id: transactionId,
                transaction_status: transactionStatus,
                deeplink_url: deeplinkUrl,
                is_sandbox: !isProd
              })
            )
          } catch (err: unknown) {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: err instanceof Error ? err.message : 'Gagal membuat QRIS' }))
          }
        })
        return
      }

      // 1.5. Simulator Endpoint (Khusus Sandbox untuk pengujian instan)
      if (req.url === '/api/simulate-sandbox-payment' && req.method === 'POST') {
        let body = ''
        req.on('data', (chunk: any) => {
          body += chunk
        })
        req.on('end', async () => {
          try {
            const parsed = JSON.parse(body || '{}')
            const deeplink = parsed.deeplink_url
            if (!deeplink || isProd) {
              res.statusCode = 400
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ error: 'deeplink_url diperlukan' }))
              return
            }

            const getRes = await fetch(deeplink)
            const text = await getRes.text()
            const orderDetailMatch = text.match(/name="orderDetail" type="hidden" value="([\s\S]*?)">/)
            if (!orderDetailMatch) {
              throw new Error('Gagal mengambil formulir simulasi.')
            }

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

            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ success: payRes.ok }))
          } catch (err: unknown) {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: err instanceof Error ? err.message : 'Gagal simulasi' }))
          }
        })
        return
      }

      // 2. Check QRIS Status Endpoint
      if (req.url?.startsWith('/api/check-status') && req.method === 'GET') {
        const urlObj = new URL(req.url, 'http://localhost')
        const orderId = urlObj.searchParams.get('order_id')
        if (!orderId) {
          res.statusCode = 400
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'order_id wajib disertakan' }))
          return
        }

        try {
          const response = await fetch(`${baseApiUrl}/v2/${encodeURIComponent(orderId)}/status`, {
            method: 'GET',
            headers: {
              Accept: 'application/json',
              Authorization: authHeader
            }
          })
          const result = await response.json()
          res.statusCode = response.status
          res.setHeader('Content-Type', 'application/json')
          res.end(
            JSON.stringify({
              order_id: orderId,
              transaction_status: result.transaction_status || 'unknown',
              settlement_time: result.settlement_time || null,
              raw: result
            })
          )
        } catch (err: unknown) {
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: err instanceof Error ? err.message : 'Gagal memeriksa status' }))
        }
        return
      }

      next()
    })
  }
})

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    midtransApiPlugin(),
    VitePWA({
      registerType: 'prompt',
      includeAssets: ['icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'],
      manifest: {
        name: 'Ide Main',
        short_name: 'Ide Main',
        description: 'Setiap hari satu ide bermain untuk si kecil.',
        theme_color: '#FACC15',
        background_color: '#FFFDF5',
        display: 'standalone',
        start_url: '/#/home',
        icons: [
          { src: '/icons/icon-192.png?v=2', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png?v=2', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: '/icons/icon-512.png?v=2', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,woff2}', 'icons/*.png', 'favicon.*'],
        navigateFallback: 'index.html',
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.destination === 'image',
            handler: 'CacheFirst',
            options: {
              cacheName: 'idemain-gambar',
              expiration: { maxEntries: 40, maxAgeSeconds: 30 * 24 * 3600 }
            }
          }
        ]
      }
    })
  ],
  test: {
    environment: 'jsdom',
    setupFiles: ['src/test/setup.js']
  }
})
