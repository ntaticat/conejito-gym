import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), react(), VitePWA({
    registerType: 'autoUpdate',
    injectRegister: 'auto',
    manifest: {
      name: 'Conejito Gym',
      short_name: 'ConejitoGym',
      description: 'Cronometro para hacer ejercicio',
      theme_color: '#cccccc',
      icons: [
        {
          src: '/chilemorron.jpg',
          sizes: '192x192',
          type: 'image/jpeg'
        },
        {
          src: '/chilemorron.jpg',
          sizes: '917x917',
          type: 'image/jpeg'
        },
        {
          src: '/chilemorron.jpg',
          sizes: '917x917',
          type: 'image/jpeg',
          purpose: 'any maskable'
        }
      ]
    }
  })],
  server: {
    host: true
  }
})
