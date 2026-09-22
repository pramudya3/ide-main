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
            const grossAmount = Number(env.VITE_PRO_PRICE) || 25000

            const midtransPayload = {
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
                  name: 'Ide Main Pro (250+ Ide Bermain)'
                }
              ],
              qris: {
                acquirer: 'gopay'
              }
            }

            const response = await fetch(`${baseApiUrl}/v2/charge`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
                Authorization: authHeader
              },
              body: JSON.stringify(midtransPayload)
            })

            const result = await response.json()
            res.statusCode = response.status
            res.setHeader('Content-Type', 'application/json')

            // Extract QR image url and raw string
            const qrAction = Array.isArray(result.actions) ? result.actions.find((a: any) => a.name === 'generate-qr-code') : null
            res.end(
              JSON.stringify({
                order_id: orderId,
                gross_amount: grossAmount,
                qr_url: qrAction?.url || null,
                qr_string: result.qr_string || null,
                transaction_id: result.transaction_id || null,
                transaction_status: result.transaction_status || null,
                raw: result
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
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,jpg,jpeg,webp,woff2}'],
        navigateFallback: 'index.html'
      }
    })
  ],
  test: {
    environment: 'jsdom',
    setupFiles: ['src/test/setup.js']
  }
})
