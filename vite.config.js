import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Allow network access
    port: 5173,
    allowedHosts: [
      'earrings-lenses-divisions-specifics.trycloudflare.com',
      'localhost',
      '.trycloudflare.com'
    ],
    proxy: {
      '/api': {
        target: 'https://plugin-continent-thumbzilla-challenging.trycloudflare.com',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
