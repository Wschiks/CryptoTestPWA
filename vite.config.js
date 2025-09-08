import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate', // auto update van service worker
      manifest: {
        name: 'Crypto School Project',
        short_name: 'CryptoSchool',
        description: 'Leer crypto met onze PWA!',
        theme_color: '#ffffff',
        background_color: '#ffffff',
        display: 'standalone',
        start_url: '/',
        icons: [
          {
            src: '/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      },
      workbox: {
        runtimeCaching: [
          {
            // Cache API calls (pas URL aan naar jouw API endpoint)
            urlPattern: /^https:\/\/api\.coingecko\.com\/api\/v3\//,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'api-cache',
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 * 60 * 24 // 1 dag
              }
            }
          }
        ]
      }
    })
  ],
  server: {
    host: true, // maakt dev server toegankelijk op lokaal netwerk
    port: 4173
  },
  preview: {
    host: true,
    port: 4173
  }
})
