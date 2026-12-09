import type { ReactNode } from 'react'
import { Arrow } from '../components/primitives'
import { nav, site } from '../data/content'
import { blogPath, listedPosts, type Post } from '../data/posts'

export type Heading = { id: string; text: string }

const shell = 'mx-auto max-w-[1560px] px-4 md:px-8'
const formatDate = (day: string) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(day))

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="grain">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-70 focus:bg-paper focus:p-3">Skip to content</a>
      <header className="sticky top-0 z-50 border-b border-rule bg-paper/90 backdrop-blur-md">
        <div className={`${shell} flex h-16 items-center justify-between`}>
          <a href="/" className="font-serif text-[1.4rem] leading-none">{site.name}</a>
          <nav aria-label="Primary" className="flex items-center gap-5 md:gap-7">
            {nav.map((item) => {
              // On these pages, Work and Writing go to the case studies and guides.
              const own = { '#work': '/work', '#writing': blogPath }[item.href]
              const page = !item.href.startsWith('#')
              return (
                <a
                  key={item.href}
                  href={own ?? (page ? item.href : `/${item.href}`)}
                  className={`link-underline py-3 text-sm text-ink-2 hover:text-ink ${own || page ? '' : 'hidden lg:block'}`}
                >
                  {item.label}
                </a>
              )
            })}
            <button type="button" data-theme-toggle aria-label="Switch color theme" className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-paper-2">
              <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden>
                <circle cx="10" cy="10" r="7.25" fill="none" stroke="currentColor" strokeWidth="1.3" />
                <path d="M10 2.75a7.25 7.25 0 0 0 0 14.5z" fill="currentColor" />
              </svg>
            </button>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className={`${shell} mt-24 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-rule py-6`}>
        <p className="label">© 2026 {site.name}</p>
        <p className="label"><a href="/">Portfolio</a> · <a href="/hire">Hire me</a> · <a href="/cost-calculator">Cost calculator</a> · <a href="/work">Case studies</a> · <a href={blogPath}>All guides</a></p>
      </footer>
    </div>
  )
}

function PostRow({ post, heading: Title = 'h2' }: { post: Post; heading?: 'h2' | 'h3' }) {
  return (
    <li className="border-t border-rule">
      <a href={`${blogPath}/${post.slug}`} className="group grid grid-cols-12 items-baseline gap-x-6 gap-y-2 py-7">
        <span className="label col-span-12 md:col-span-3">{post.section}</span>
        <span className="col-span-12 md:col-span-8">
          <Title className="font-serif text-[clamp(1.6rem,2.7vw,2.5rem)] leading-[1.1] group-hover:text-accent">{post.title}</Title>
          <span className="mt-2 block max-w-[68ch] text-ink-2">{post.description}</span>
        </span>
      </a>
    </li>
  )
}

export function BlogIndex() {
  return (
    <Layout>
      <div className={`${shell} pt-16 md:pt-24`}>
        <h1 className="max-w-[16ch] font-serif text-[clamp(2.9rem,7.5vw,7rem)] leading-[0.96] tracking-[-0.02em]">
          Freelance web development, <em className="text-accent">explained.</em>
        </h1>
        <p className="mt-7 mb-14 max-w-[60ch] text-lg leading-relaxed text-ink-2 md:mb-20">
          Guides for founders and small businesses hiring a freelance developer: what it costs, what to put in writing, and what good work looks like.
        </p>
        <ul className="border-b border-rule">
          {listedPosts.map((post) => <PostRow key={post.slug} post={post} />)}
        </ul>
      </div>
    </Layout>
  )
}

export function PostPage({ post, html, headings, minutes }: { post: Post; html: string; headings: Heading[]; minutes: number }) {
  const others = listedPosts.filter((p) => p !== post)
  const related = [...others.filter((p) => p.section === post.section), ...others.filter((p) => p.section !== post.section)].slice(0, 3)
  const changed = post.updated && post.updated !== post.published

  return (
    <Layout>
      <article className={`${shell} pt-10 md:pt-16`}>
        <nav aria-label="Breadcrumb" className="label">
          <a href="/">Home</a> / <a href={blogPath}>Writing</a> / {post.section}
        </nav>
        <h1 className="mt-6 max-w-[20ch] font-serif text-[clamp(2.6rem,6vw,5.5rem)] leading-none tracking-[-0.015em]">{post.title}</h1>
        <p className="mt-6 text-sm text-ink-2">
          By <a href="/#about" rel="author" className="underline underline-offset-4">{site.name}</a>
          {' · '}<time dateTime={post.published}>{formatDate(post.published)}</time>
          {changed && <> · Updated <time dateTime={post.updated}>{formatDate(post.updated!)}</time></>}
          {' · '}{minutes} min read
        </p>

        <div className="mt-10 grid grid-cols-12 gap-x-6 gap-y-10 border-t border-rule pt-10 md:mt-14">
          <nav aria-label="On this page" data-toc className="col-span-12 lg:sticky lg:top-24 lg:col-span-3 lg:max-h-[calc(100dvh-8rem)] lg:self-start lg:overflow-y-auto">
            <p className="label">On this page</p>
            <ol className="mt-3 text-sm text-ink-2 lg:border-l lg:border-rule">
              {headings.map((h) => (
                <li key={h.id}>
                  <a
                    href={`#${h.id}`}
                    className="block py-1 transition-colors duration-300 hover:text-accent lg:-ml-px lg:border-l-2 lg:border-transparent lg:py-1.5 lg:pl-4 lg:aria-[current]:border-accent lg:aria-[current]:text-accent"
                  >
                    {h.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="col-span-12 min-w-0 lg:col-span-8 lg:col-start-5">
            <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
            <aside className="mt-16 max-w-[68ch] border-y border-rule-strong py-8">
              <p className="font-serif text-3xl leading-tight">Have a project in mind?</p>
              <p className="mt-3 leading-relaxed text-ink-2">
                I'm {site.name}, a full stack engineer in {site.location}, available for select engagements. Send a few lines about what you need.
              </p>
              <p className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
                <a href={`mailto:${site.email}`} className="underline underline-offset-4">{site.email}</a>
                <a href={site.booking} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5">Book a call <Arrow className="text-accent" /></a>
                <a href="/hire" className="inline-flex items-center gap-1.5">Rates and how I work <Arrow className="text-accent" /></a>
              </p>
            </aside>
          </div>
        </div>
      </article>

      <section className={`${shell} pt-20`}>
        <h2 className="pb-6 font-serif text-4xl">Read next</h2>
        <ul className="border-b border-rule">
          {related.map((p) => <PostRow key={p.slug} post={p} heading="h3" />)}
        </ul>
      </section>
    </Layout>
  )
}
