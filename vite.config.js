import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// BASE_PATH : sous-dossier de publication (GitHub Pages : "/elamel/"). Mettre "/" pour un domaine dédié.
// https://vite.dev/config/
export default defineConfig({
  base: process.env.BASE_PATH ?? '/elamel/',
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 700,
  },
})
