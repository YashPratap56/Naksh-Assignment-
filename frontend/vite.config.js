import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    // In local development we proxy API calls to localhost:5000 (backend dev server).
    // When running with Docker compose the frontend image uses nginx for proxying.
    proxy: {
      '/products': 'http://localhost:5000',
      '/cart': 'http://localhost:5000',
      '/auth': 'http://localhost:5000',
      '/admin': 'http://localhost:5000'
    }
  }
})
