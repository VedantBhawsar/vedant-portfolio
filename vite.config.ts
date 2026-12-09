import { readFile } from 'node:fs/promises'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/** Serves /d, /d/:slug and the sitemap in dev. Production builds prerender them. */
const blogDev = (): Plugin => ({
  name: 'blog-dev',
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      const path = (req.url ?? '/').split('?')[0].replace(/\/$/, '')
      if (path !== '/d' && !path.startsWith('/d/') && path !== '/hire' && path !== '/cost-calculator' && path !== '/work' && !path.startsWith('/work/') && path !== '/sitemap.xml') return next()
      try {
        const { blogPages, sitemap } = await server.ssrLoadModule('/src/entry-server.tsx')
        if (path === '/sitemap.xml') {
          res.setHeader('Content-Type', 'application/xml')
          return res.end(sitemap())
        }
        const page = (blogPages() as { path: string; head: string; html: string }[]).find((p) => p.path === path)
        if (!page) {
          res.statusCode = 404
          return res.end('Not found')
        }
        const template = await readFile('blog.html', 'utf8')
        const html = template.replace('<!--page-head-->', () => page.head).replace('<!--page-html-->', () => page.html)
        res.setHeader('Content-Type', 'text/html')
        res.end(await server.transformIndexHtml(path, html))
      } catch (error) {
        next(error)
      }
    })
  },
})

export default defineConfig({
  plugins: [react(), tailwindcss(), blogDev()],
  build: { rolldownOptions: { input: ['index.html', 'blog.html'] } },
})
