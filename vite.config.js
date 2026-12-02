import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5175,
    open: true,
  },
  build: {
    rollupOptions: {
      output: {
        // Bibliothèques isolées : mises en cache indépendamment du contenu du site
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (id.includes('gsap')) return 'gsap'
          if (id.includes('@phosphor-icons')) return 'icons'
          if (/react|scheduler|@remix-run/.test(id)) return 'react'
          return 'vendor'
        },
      },
    },
  },
})
