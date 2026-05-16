import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  // Serve landing.html at the root URL instead of the app
  root: '.',
  build: {
    rollupOptions: {
      input: {
        landing: resolve(__dirname, 'landing.html'),
        auth:    resolve(__dirname, 'auth.html'),
        app:     resolve(__dirname, 'index.html'),
      },
    },
  },
})
