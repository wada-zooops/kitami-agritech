import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // 0.0.0.0でリッスン（Docker用）
    port: 5173,
    strictPort: true,
    watch: {
      usePolling: true, // Dockerでのホットリロードに必要
    },
  },
})
