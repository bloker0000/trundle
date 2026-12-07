import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

// the app has pages of its own like /app/route, they all get app/index.html. vercel.json does the same online
function serveAppPages(): Plugin {
  const rewriteAppPages = (request: { url?: string }, _response: unknown, next: () => void) => {
    if (request.url && /^\/app\/[^.]*$/.test(request.url.split('?')[0])) request.url = '/app/index.html'
    next()
  }
  return {
    name: 'serve-app-pages',
    configureServer: (server) => void server.middlewares.use(rewriteAppPages),
    configurePreviewServer: (server) => void server.middlewares.use(rewriteAppPages),
  }
}

// link previews need the full address of og.png, vercel gives it while it builds there.
// a build anywhere else has no preview image
function addPreviewImage(): Plugin {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
  return {
    name: 'add-preview-image',
    transformIndexHtml: (_html, { path: page }) => {
      if (!host || page !== '/index.html') return []
      return [
        { tag: 'meta', attrs: { property: 'og:image', content: `https://${host}/og.png` } },
        { tag: 'meta', attrs: { property: 'og:url', content: `https://${host}` } },
      ]
    },
  }
}

export default defineConfig({
  plugins: [react(), serveAppPages(), addPreviewImage()],
  // no fallback to index.html, so a route that was never recorded is a 404 here too
  appType: 'mpa',
  build: {
    // the map library alone is about 1100 kB, the warning would only ever be about that file
    chunkSizeWarningLimit: 1200,
    rolldownOptions: {
      input: ['index.html', 'app/index.html'],
      output: {
        // the map library is most of the download and changes less often than the app
        codeSplitting: { groups: [{ name: 'maplibre', test: /node_modules[\\/]maplibre-gl/ }] },
      },
    },
  },
  test: {
    include: ['tests/**/*.test.{ts,tsx}'],
  },
})
