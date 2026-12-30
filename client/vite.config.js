import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const host = env.VERCEL_PROJECT_PRODUCTION_URL
  const site = (env.VITE_SITE_URL || env.URL || (host ? `https://${host}` : '')).replace(/\/$/, '')
  return {
    plugins: [react(), { name: 'site-url', transformIndexHtml: html => html.replaceAll('__SITE__', site) }]
  }
})
