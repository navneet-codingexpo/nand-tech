import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { routes } from '../src/routes.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

function extract(file) {
  const html = readFileSync(file, 'utf8')
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim() ?? 'Nand Advanced Technologies'
  const description = html.match(/name="description"\s+content="([^"]*)"/)?.[1]?.trim() ?? ''
  const main = html.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0]
  if (!main) throw new Error(`No <main> in ${file}`)
  return { title, description, html: main }
}

const pages = {
  '/': extract(resolve(root, 'index.html')),
}

for (const [slug, path] of Object.entries(routes)) {
  pages[path] = extract(resolve(root, 'pages', `${slug}.html`))
}

const outDir = resolve(root, 'client/src/content')
mkdirSync(outDir, { recursive: true })
writeFileSync(resolve(outDir, 'pages.json'), JSON.stringify(pages))
console.log(`Wrote ${Object.keys(pages).length} pages`)
