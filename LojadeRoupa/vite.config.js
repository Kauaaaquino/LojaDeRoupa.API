import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      // Proxy opcional - mantém as chamadas diretas funcionando também
      // '/api': 'http://localhost:3000',
      // '/auth': 'http://localhost:3000',
      // '/cart': 'http://localhost:3000',
      // '/users': 'http://localhost:3000',
    }
  }
})
