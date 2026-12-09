import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, './src') },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('framer-motion')) return 'motion'
            if (id.includes('react-hook-form') || id.includes('zod') || id.includes('@hookform'))
              return 'forms'
            if (id.includes('react-router') || id.includes('/react/') || id.includes('react-dom'))
              return 'vendor'
          }
        },
      },
    },
  },
})
