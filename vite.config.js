import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg', 'favicon.svg'],
      manifest: {
        name: 'Hari Ini Main Apa?',
        short_name: 'Main Apa?',
        description: 'Setiap hari satu ide bermain untuk si kecil.',
        theme_color: '#FACC15',
        background_color: '#FFFDF5',
        display: 'standalone',
        start_url: '/#/home',
        icons: [
          { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }
        ]
      },
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png}'] }
    })
  ],
  test: {
    environment: 'jsdom',
    setupFiles: ['src/test/setup.js']
  }
})