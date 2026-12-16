import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Pages serves the site at /claude.md/
export default defineConfig({
  base: '/claude.md/',
  plugins: [react(), tailwindcss()],
  server: { fs: { allow: ['..'] } },
  build: { chunkSizeWarningLimit: 700 },
})
