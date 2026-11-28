import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const target = env.VITE_API_URL || 'https://api.dhanlaxmiro.services'
  const apiProxy = {
    target,
    changeOrigin: true,
    configure(proxy) {
      // This is a server-to-server request; the browser talks only to Vite.
      proxy.on('proxyReq', request => request.removeHeader('origin'))
    },
  }
  return {
    plugins: [react(), tailwindcss()],
    server: { proxy: { '/api': apiProxy } },
    preview: { proxy: { '/api': apiProxy } },
  }
})
