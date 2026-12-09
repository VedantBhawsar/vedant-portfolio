// Creates missing share images in public/og using headless Chrome.
// Delete an image to regenerate it. Set CHROME to use another Chrome path.
import { execFile } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { resolve } from 'node:path'
import { promisify } from 'node:util'
import { posts } from '../src/data/posts.ts'
import { caseStudies } from '../src/data/work.ts'

const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const root = resolve(import.meta.dirname, '..')
const font = await readFile(resolve(root, 'node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2'), 'base64')
const temp = await mkdtemp(resolve(tmpdir(), 'og-'))
const run = promisify(execFile)
await mkdir(resolve(root, 'public/og'), { recursive: true })

const card = (title, label) => `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Instrument; src: url(data:font/woff2;base64,${font}) }
* { box-sizing: border-box; margin: 0 }
body { width: 1200px; height: 675px; padding: 64px 72px; display: flex; flex-direction: column; justify-content: space-between; background: #f2ede3; color: #1a1814; font: 26px Helvetica, sans-serif }
h1 { font: 400 112px/1 Instrument, serif; letter-spacing: -0.015em; text-wrap: balance }
p { display: flex; justify-content: space-between; border-top: 2px solid #b23a1e; padding-top: 24px }
</style><span>${label}</span><h1>${title}</h1><p><span>Vedant Bhavsar</span><span>vedxnt.com</span></p>`

for (const { slug, title, section } of [{ slug: 'index', title: 'Freelance web development, explained', section: 'Guides' }, { slug: 'hire', title: 'Hire a freelance full stack developer', section: 'Freelance · Bengaluru' }, { slug: 'cost-calculator', title: 'What will your web app cost?', section: 'Free cost calculator' }, { slug: 'work', title: 'How I build, case by case', section: 'Case studies' }, ...caseStudies.map((s) => ({ slug: `work-${s.slug}`, title: s.title.split(': ')[1], section: `Case study · ${s.project}` })), ...posts]) {
  const out = resolve(root, `public/og/${slug}.jpg`)
  if (existsSync(out)) continue
  const html = resolve(temp, `${slug}.html`)
  const png = resolve(temp, `${slug}.png`)
  await writeFile(html, card(title, section))
  // Chrome can linger after writing the file, so a timeout is fine if the image exists.
  await run(chrome, ['--headless=new', `--user-data-dir=${temp}/profile`, '--hide-scrollbars', '--window-size=1200,675', `--screenshot=${png}`, `file://${html}`], { timeout: 15_000, killSignal: 'SIGKILL' }).catch((error) => {
    if (!existsSync(png)) throw error
  })
  await run('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '85', png, '--out', out])
  console.log(`public/og/${slug}.jpg`)
}
await rm(temp, { recursive: true, force: true })
