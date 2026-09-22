import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

import type { Plugin } from 'vite'
import { loadEnv } from 'vite'

const midtransApiPlugin = (): Plugin => ({
  name: 'midtrans-api',
  configureServer(server) {
    server.middlewares.use((req: any, res: any, next: any) => {
      if (req.url === '/api/charge' && req.method === 'POST') {
        const env = loadEnv(server.config.mode, '.', '')
        const serverKey = env.MIDTRANS_SERVER_KEY || ''
        const isProd = env.MIDTRANS_IS_PRODUCTION === 'true'

        let body = ''
        req.on('data', (chunk: any) => {
          body += chunk
        })
        req.on('end', async () => {
          try {
            const data = JSON.parse(body || '{}')
            const orderId = `IDEMAIN-${Date.now()}-${Math.floor(Math.random() * 1000)}`
            const grossAmount = Number(env.VITE_PRO_PRICE) || 25000

            const midtransEndpoint = isProd
              ? 'https://app.midtrans.com/snap/v1/transactions'
              : 'https://app.sandbox.midtrans.com/snap/v1/transactions'

            const authHeader = `Basic ${btoa(`${serverKey}:`)}`

            const midtransPayload = {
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
              customer_details: {
                first_name: data.name || 'Bunda',
                email: data.email || 'bunda@idemain.com',
                phone: data.phone || '08123456789'
              }
            }

            const response = await fetch(midtransEndpoint, {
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
            res.end(JSON.stringify({ ...result, order_id: orderId }))
          } catch (err: unknown) {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ error: err instanceof Error ? err.message : 'Gagal memproses transaksi' }))
          }
        })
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
