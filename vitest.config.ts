import { defineConfig } from 'vitest/config'
import vuePlugin from '@vitejs/plugin-vue'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default defineConfig({
  plugins: [
    vuePlugin(),
  ],
  test: {
    environment: 'jsdom',
    coverage: {
      reporter: ['text', 'text-summary'],
    },
    setupFiles: [
      './vitest.setup.ts'
    ]
  },
  resolve: {
    extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue'],
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})