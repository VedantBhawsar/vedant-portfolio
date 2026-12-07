// Writes rendered HTML for the homepage and every blog page, plus the sitemap,
// so crawlers get real content without running JavaScript. Runs after both
// Vite builds.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(import.meta.dirname, '..')
const dist = resolve(root, 'dist')
const ssrDir = resolve(root, 'dist-ssr')

const { render, blogPages, sitemap } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href)

const fill = (html, marker, content) => {
  if (!html.includes(marker)) throw new Error(`${marker} not found in template`)
  return html.replace(marker, () => content)
}

const home = resolve(dist, 'index.html')
await writeFile(home, fill(await readFile(home, 'utf8'), '<!--app-html-->', render()))

const blogTemplate = resolve(dist, 'blog.html')
const template = await readFile(blogTemplate, 'utf8')
const pages = blogPages()
for (const page of pages) {
  const dir = resolve(dist, `.${page.path}`)
  await mkdir(dir, { recursive: true })
  await writeFile(resolve(dir, 'index.html'), fill(fill(template, '<!--page-head-->', page.head), '<!--page-html-->', page.html))
}

await writeFile(resolve(dist, 'sitemap.xml'), sitemap())
await rm(blogTemplate)
await rm(ssrDir, { recursive: true, force: true })
console.log(`Prerendered the homepage, ${pages.length} blog pages and sitemap.xml`)
