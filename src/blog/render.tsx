// Renders /d and /d/:slug to static HTML. Runs at build time and in the dev
// server only, so none of the post content ships in the homepage bundle.
import { Marked } from 'marked'
import { renderToStaticMarkup } from 'react-dom/server'
import { site } from '../data/content'
import { blogPath, listedPosts, posts, type Post } from '../data/posts'
import { hireDescription, hirePath, hireTitle, HirePage, rate } from './hire'
import { BlogIndex, PostPage, type Heading } from './pages'
import { caseStudies, workPath, type CaseStudy } from '../data/work'
import { estimatePath } from '../data/estimate'
import { EstimatePage, estimateDescription, estimateTitle } from './estimate'
import { projectFor, StudyPage, studyUrl, workDescription, WorkIndex, workTitle } from './work'

const origin = 'https://www.vedxnt.com'
const personId = `${origin}/#person`
const blogId = `${origin}${blogPath}#blog`
const blogName = 'Field Notes by Vedant Bhavsar'
const blogTitle = 'Freelance Web Development Guides — Vedant Bhavsar'
const blogDescription =
  'Practical guides to hiring a freelance full stack developer: costs, contracts, project briefs, MVPs, integrations and handover.'

const bodies = import.meta.glob<string>('../content/blog/*.md', { query: '?raw', import: 'default', eager: true })
const studyBodies = import.meta.glob<string>('../content/work/*.md', { query: '?raw', import: 'default', eager: true })

export const postUrl = (post: Post) => `${blogPath}/${post.slug}`
const ogImage = (slug: string) => `${origin}/og/${slug}.jpg`
// Google recommends a timezone on article dates.
const isoDate = (day: string) => `${day}T00:00:00+05:30`

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function renderBody(post: Post) {
  const source = bodies[`../content/blog/${post.slug}.md`]
  if (!source) throw new Error(`Missing src/content/blog/${post.slug}.md`)
  return renderMarkdown(source)
}

function renderMarkdown(source: string) {
  const headings: Heading[] = []
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth, text }) {
        const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
        if (depth === 2) headings.push({ id, text })
        return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`
      },
      link({ href, tokens }) {
        const attrs = /^https?:/.test(href) ? ' target="_blank" rel="noreferrer"' : ''
        return `<a href="${escape(href)}"${attrs}>${this.parser.parseInline(tokens)}</a>`
      },
    },
  })
  const html = (marked.parse(source, { async: false }) as string)
    .replaceAll('<table>', '<div class="table-scroll" tabindex="0"><table>')
    .replaceAll('</table>', '</table></div>')
  const words = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length
  return { html, headings, words }
}

const person = {
  '@type': 'Person',
  '@id': personId,
  name: site.name,
  url: `${origin}/`,
  jobTitle: site.role,
  sameAs: site.socials.map((s) => s.href),
}

const breadcrumbs = (trail: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: `${origin}${path}`,
  })),
})

const posting = (post: Post) => ({
  '@type': 'BlogPosting',
  '@id': `${origin}${postUrl(post)}#article`,
  headline: post.title,
  description: post.description,
  url: `${origin}${postUrl(post)}`,
  image: { '@type': 'ImageObject', url: ogImage(post.slug), width: 1200, height: 675 },
  datePublished: isoDate(post.published),
  dateModified: isoDate(post.updated ?? post.published),
  author: { '@type': 'Person', '@id': personId, name: site.name, url: `${origin}/` },
})

function head(page: { title: string; description: string; path: string; image: string; graph: object[]; post?: Post }) {
  const url = `${origin}${page.path}`
  const { title, description, image, post } = page
  const meta = (attr: 'name' | 'property', key: string, value: string) => `<meta ${attr}="${key}" content="${escape(value)}" />`
  return [
    `<title>${escape(title)}</title>`,
    meta('name', 'description', description),
    meta('name', 'author', site.name),
    meta('name', 'robots', 'index, follow, max-image-preview:large'),
    `<link rel="canonical" href="${url}" />`,
    meta('property', 'og:type', post ? 'article' : 'website'),
    meta('property', 'og:site_name', site.name),
    meta('property', 'og:url', url),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:image', image),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '675'),
    ...(post
      ? [
          meta('property', 'article:published_time', isoDate(post.published)),
          meta('property', 'article:modified_time', isoDate(post.updated ?? post.published)),
          meta('property', 'article:section', post.section),
        ]
      : []),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:creator', '@VedantBhawsar8'),
    `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': page.graph }).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')
}

export type Page = { path: string; head: string; html: string }

export function blogPages(): Page[] {
  const index: Page = {
    path: blogPath,
    head: head({
      title: blogTitle,
      description: blogDescription,
      path: blogPath,
      image: ogImage('index'),
      graph: [
        {
          '@type': 'Blog',
          '@id': blogId,
          name: blogName,
          description: blogDescription,
          url: `${origin}${blogPath}`,
          inLanguage: 'en',
          author: { '@id': personId },
          publisher: { '@id': personId },
          blogPost: listedPosts.map(posting),
        },
        person,
        breadcrumbs([['Home', '/'], ['Writing', blogPath]]),
      ],
    }),
    html: renderToStaticMarkup(<BlogIndex />),
  }

  const hire: Page = {
    path: hirePath,
    head: head({
      title: hireTitle,
      description: hireDescription,
      path: hirePath,
      image: ogImage('hire'),
      graph: [
        {
          '@type': 'Service',
          '@id': `${origin}${hirePath}#service`,
          name: 'Freelance full stack development',
          serviceType: 'Web application development',
          description: hireDescription,
          url: `${origin}${hirePath}`,
          provider: { '@id': personId },
          areaServed: 'Worldwide',
          offers: [
            { '@type': 'Offer', priceSpecification: { '@type': 'UnitPriceSpecification', price: rate.inr, priceCurrency: 'INR', unitCode: 'HUR' } },
            { '@type': 'Offer', priceSpecification: { '@type': 'UnitPriceSpecification', price: rate.usd, priceCurrency: 'USD', unitCode: 'HUR' } },
          ],
        },
        person,
        breadcrumbs([['Home', '/'], ['Hire', hirePath]]),
      ],
    }),
    html: renderToStaticMarkup(<HirePage />),
  }

  const work: Page = {
    path: workPath,
    head: head({
      title: workTitle,
      description: workDescription,
      path: workPath,
      image: ogImage('work'),
      graph: [
        {
          '@type': 'CollectionPage',
          '@id': `${origin}${workPath}#page`,
          name: workTitle,
          description: workDescription,
          url: `${origin}${workPath}`,
          author: { '@id': personId },
          hasPart: caseStudies.map((s) => ({ '@type': 'Article', headline: s.title, url: `${origin}${studyUrl(s)}` })),
        },
        person,
        breadcrumbs([['Home', '/'], ['Case studies', workPath]]),
      ],
    }),
    html: renderToStaticMarkup(<WorkIndex />),
  }

  const studies: Page[] = caseStudies.map((study: CaseStudy) => {
    const source = studyBodies[`../content/work/${study.slug}.md`]
    if (!source) throw new Error(`Missing src/content/work/${study.slug}.md`)
    const { html, words } = renderMarkdown(source)
    const path = studyUrl(study)
    const project = projectFor(study)
    return {
      path,
      head: head({
        title: study.title,
        description: study.description,
        path,
        image: ogImage(`work-${study.slug}`),
        graph: [
          {
            '@type': 'Article',
            '@id': `${origin}${path}#article`,
            headline: study.title,
            description: study.description,
            url: `${origin}${path}`,
            image: { '@type': 'ImageObject', url: ogImage(`work-${study.slug}`), width: 1200, height: 675 },
            datePublished: isoDate(study.published),
            dateModified: isoDate(study.published),
            author: { '@type': 'Person', '@id': personId, name: site.name, url: `${origin}/` },
            publisher: { '@id': personId },
            mainEntityOfPage: { '@type': 'WebPage', '@id': `${origin}${path}` },
            about: {
              '@type': 'SoftwareApplication',
              name: project.title,
              applicationCategory: 'WebApplication',
              operatingSystem: 'Web',
              url: project.live,
              ...(project.github ? { sameAs: [project.github] } : {}),
              creator: { '@id': personId },
            },
            wordCount: words,
            inLanguage: 'en',
          },
          person,
          breadcrumbs([['Home', '/'], ['Case studies', workPath], [study.project, path]]),
        ],
      }),
      html: renderToStaticMarkup(<StudyPage study={study} html={html} />),
    }
  })

  const calculator: Page = {
    path: estimatePath,
    head: head({
      title: estimateTitle,
      description: estimateDescription,
      path: estimatePath,
      image: ogImage('cost-calculator'),
      graph: [
        {
          '@type': 'WebApplication',
          '@id': `${origin}${estimatePath}#app`,
          name: 'Web app cost calculator',
          description: estimateDescription,
          url: `${origin}${estimatePath}`,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          isAccessibleForFree: true,
          offers: { '@type': 'Offer', price: 0, priceCurrency: 'INR' },
          author: { '@id': personId },
        },
        person,
        breadcrumbs([['Home', '/'], ['Cost calculator', estimatePath]]),
      ],
    }),
    html: renderToStaticMarkup(<EstimatePage />),
  }

  return [
    index,
    hire,
    calculator,
    work,
    ...studies,
    ...posts.map((post) => {
      const { html, headings, words } = renderBody(post)
      const path = postUrl(post)
      return {
        path,
        head: head({
          title: post.title,
          description: post.description,
          path,
          image: ogImage(post.slug),
          post,
          graph: [
            {
              ...posting(post),
              mainEntityOfPage: { '@type': 'WebPage', '@id': `${origin}${path}` },
              isPartOf: { '@type': 'Blog', '@id': blogId, name: blogName, url: `${origin}${blogPath}` },
              publisher: { '@id': personId },
              articleSection: post.section,
              keywords: post.keywords,
              wordCount: words,
              inLanguage: 'en',
            },
            person,
            breadcrumbs([['Home', '/'], ['Writing', blogPath], [post.title, path]]),
          ],
        }),
        html: renderToStaticMarkup(<PostPage post={post} html={html} headings={headings} minutes={Math.ceil(words / 220)} />),
      }
    }),
  ]
}

export function sitemap() {
  const latest = [...posts.map((p) => p.updated ?? p.published), ...caseStudies.map((s) => s.published)].sort().at(-1)!
  const entry = (path: string, day: string) => `  <url>\n    <loc>${origin}${path}</loc>\n    <lastmod>${day}</lastmod>\n  </url>`
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    entry('/', latest),
    entry(hirePath, latest),
    entry(estimatePath, latest),
    entry(blogPath, latest),
    entry(workPath, caseStudies.map((s) => s.published).sort().at(-1)!),
    ...caseStudies.map((s) => entry(studyUrl(s), s.published)),
    ...posts.map((p) => entry(postUrl(p), p.updated ?? p.published)),
    '</urlset>',
    '',
  ].join('\n')
}
