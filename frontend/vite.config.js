import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  if (mode === 'production') {
    const apiUrl = env.VITE_API_URL
    if (!apiUrl) {
      throw new Error('VITE_API_URL must be set for production builds.')
    }

    if (new URL(apiUrl).protocol !== 'https:') {
      throw new Error('VITE_API_URL must use HTTPS for production builds.')
    }
  }

  return {
    plugins: [react()],
  }
})
