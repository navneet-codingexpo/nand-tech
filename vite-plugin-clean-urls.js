import { mkdirSync, renameSync, rmSync, existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { pathToSlug, routes, fileForSlug } from './src/routes.js'

function normalizePath(url = '/') {
  const bare = url.split('?')[0].split('#')[0]
  if (bare.length > 1 && bare.endsWith('/')) return bare.slice(0, -1)
  return bare
}

const redirects = {
  '/careers/current-openings': '/careers',
  '/pages/current-openings.html': '/careers',
}

function cleanUrlsMiddleware(req, res, next) {
  const original = req.url || '/'
  const [pathPart, query = ''] = original.split('?')
  const path = normalizePath(pathPart)
  const qs = query ? `?${query}` : ''

  if (redirects[path]) {
    res.statusCode = 301
    res.setHeader('Location', `${redirects[path]}${qs}`)
    res.end()
    return
  }

  // Legacy → clean redirect
  const legacy = path.match(/^\/pages\/([a-z0-9-]+)\.html$/)
  if (legacy && routes[legacy[1]]) {
    res.statusCode = 301
    res.setHeader('Location', `${routes[legacy[1]]}${qs}`)
    res.end()
    return
  }

  // Clean path → actual HTML file
  const slug = pathToSlug[path]
  if (slug) {
    req.url = `${fileForSlug(slug)}${qs}`
  }

  next()
}

function emitCleanBuild(outDir) {
  for (const [slug, path] of Object.entries(routes)) {
    const from = join(outDir, 'pages', `${slug}.html`)
    if (!existsSync(from)) continue
    const toDir = join(outDir, path.replace(/^\//, ''))
    const to = join(toDir, 'index.html')
    mkdirSync(toDir, { recursive: true })
    renameSync(from, to)
  }

  const pagesDir = join(outDir, 'pages')
  if (existsSync(pagesDir) && readdirSync(pagesDir).length === 0) {
    rmSync(pagesDir, { recursive: true, force: true })
  }
}

export function cleanUrlsPlugin() {
  let outDir = 'dist'

  return {
    name: 'clean-urls',
    configResolved(config) {
      outDir = config.build.outDir
    },
    configureServer(server) {
      server.middlewares.use(cleanUrlsMiddleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use(cleanUrlsMiddleware)
    },
    closeBundle() {
      const absOut = outDir.startsWith('/') ? outDir : join(process.cwd(), outDir)
      emitCleanBuild(absOut)
    },
  }
}
