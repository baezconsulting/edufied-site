import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// One HTML file per page, so each product has a real URL (/edis/, /veda/, /calpads/)
// that works on any static host with no server rewrites.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        edis: resolve(__dirname, 'edis/index.html'),
        calpads: resolve(__dirname, 'calpads/index.html'),
        veda: resolve(__dirname, 'veda/index.html'),
        balanced: resolve(__dirname, 'balanced-classrooms/index.html'),
      },
    },
  },
})
