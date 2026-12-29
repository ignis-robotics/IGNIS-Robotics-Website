import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    rollupOptions: {
      output: {
        entryFileNames: 'assets/index-Dib_OQaN.js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: (assetInfo) => {
          const name = assetInfo.name || assetInfo.names?.[0] || ''
          return name.endsWith('.css')
            ? 'assets/index-jg9VpE_m.css'
            : 'assets/[name][extname]'
        },
      },
    },
  },
})
