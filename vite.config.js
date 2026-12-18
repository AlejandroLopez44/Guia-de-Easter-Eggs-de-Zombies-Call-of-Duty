import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ mode }) => ({
  base: process.env.NODE_ENV === 'production' || mode === 'production'
    ? '/Guia-de-Easter-Eggs-de-Zombies-Call-of-Duty/'
    : '/',
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
}))
