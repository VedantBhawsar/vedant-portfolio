// Writes the rendered page into dist/index.html so crawlers get real content
// without running JavaScript. Runs after both Vite builds.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(import.meta.dirname, '..')
const ssrDir = resolve(root, 'dist-ssr')
const template = resolve(root, 'dist/index.html')
const marker = '<!--app-html-->'

const { render } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href)
const html = await readFile(template, 'utf8')
if (!html.includes(marker)) throw new Error(`${marker} not found in dist/index.html`)

const app = render()
await writeFile(template, html.replace(marker, () => app))
await rm(ssrDir, { recursive: true, force: true })
console.log(`Prerendered dist/index.html (${app.length} characters of HTML)`)
