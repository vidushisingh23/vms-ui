import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  server: {
    host: '0.0.0.0',
    proxy: {
      '/recording-api': {
        target: 'http://14.195.152.244:8004',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/recording-api/, ''),
      },
    },
  },
})