import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/mahmoud-ammar-portfolio/', // غير الاسم ده لاسم الريبو بتاعك على GitHub
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'animation': ['framer-motion']
        }
      }
    }
  },
  server: {
    port: 3000,
    open: true
  }
})