import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Vercel serves the site at the root
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
  server: { fs: { allow: ['..'] } },
  build: { chunkSizeWarningLimit: 700 },
})
