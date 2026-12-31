import { defineConfig } from 'vite'
import { guidePages } from './guides'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [guidePages(), react(), tailwindcss()],
  server: {
    port: 5173,
    host: true,
  },
})
