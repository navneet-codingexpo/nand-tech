import { defineConfig } from 'vite'
import { readdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { cleanUrlsPlugin } from './vite-plugin-clean-urls.js'

const rootDir = dirname(fileURLToPath(import.meta.url))
const pagesDir = resolve(rootDir, 'pages')
const pageInputs = Object.fromEntries(
  readdirSync(pagesDir)
    .filter((file) => file.endsWith('.html'))
    .map((file) => [file.replace(/\.html$/, ''), resolve(pagesDir, file)]),
)

export default defineConfig({
  plugins: [cleanUrlsPlugin()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(rootDir, 'index.html'),
        ...pageInputs,
      },
    },
  },
})
