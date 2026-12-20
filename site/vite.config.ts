import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Pages serves the site at /claudesetup/
export default defineConfig({
  base: '/claudesetup/',
  plugins: [react(), tailwindcss()],
  server: { fs: { allow: ['..'] } },
  build: { chunkSizeWarningLimit: 700 },
})
