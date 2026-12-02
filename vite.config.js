import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import seoFeeds from './scripts/seo-feeds.js'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return {
    plugins: [react(), seoFeeds({ siteUrl: env.VITE_SITE_URL })],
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
            if (id.includes('leaflet')) return 'leaflet'
            if (id.includes('@phosphor-icons')) return 'icons'
            if (/react|scheduler|@remix-run/.test(id)) return 'react'
            return 'vendor'
          },
        },
      },
    },
  }
})
