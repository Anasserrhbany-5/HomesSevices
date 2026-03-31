import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  css: {
    postcss: './postcss.config.js',
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost/gestion-travaux-domiciles4/backend',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '/index.php/api')
      }
    }
  }
})
