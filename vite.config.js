import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// BASE_PATH : sous-dossier de publication. "/" pour elamelcpmc.com, "/elamel/" pour le miroir GitHub Pages.
// https://vite.dev/config/
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 700,
  },
})
