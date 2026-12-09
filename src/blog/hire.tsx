import { Arrow } from '../components/primitives'
import { projects, site } from '../data/content'
import { blogPath } from '../data/posts'
import { caseStudies, workPath } from '../data/work'
import { rate as rates } from '../data/estimate'
import { Layout } from './pages'

export const hirePath = '/hire'
export const rate = { inr: rates.INR, usd: rates.USD }
export const hireTitle = 'Hire a Freelance Full Stack Developer in Bengaluru'
export const hireDescription = `Hire ${site.name}, a freelance full stack developer in Bengaluru, for SaaS MVPs, web apps, payments and AI features. ₹1,500 or $20 an hour.`

const shell = 'mx-auto max-w-[1560px] px-4 md:px-8'

/** Fades an element up when it scrolls into view. See [data-reveal] in index.css. */
const reveal = (delay = 0) => ({ 'data-reveal': '', style: { '--d': `${delay}s` } as React.CSSProperties })
const guide = (slug: string) => `${blogPath}/${slug}`

const services = [
  {
    title: 'SaaS MVPs and web apps',
    body: 'Login, dashboards, roles, billing and the one feature your product is for. Built with Next.js or React, NestJS or Node, and PostgreSQL.',
    proof: 'ClipFlow, Sniplink, Dorayme',
    guide: guide('saas-mvp-freelance-developer'),
  },
  {
    title: 'Payments and integrations',
    body: 'Stripe, Razorpay, WhatsApp, webhooks and third-party APIs, wired up so a paid order never goes missing.',
    proof: 'HookScope, Sniplink',
    guide: guide('stripe-webhook-integration-checklist'),
  },
  {
    title: 'AI features',
    body: 'Chatbots that answer from your documents, AI voice agents and LLM workflows inside real product screens, tested against real questions.',
    proof: 'DocSense, AI voice agent platform at SimuPhish',
    guide: guide('ai-chatbot-for-business-documents'),
  },
  {
    title: 'Backends and background jobs',
    body: 'APIs, queues and workers for the slow parts: video processing, imports, emails and reports, with retries and alerts.',
    proof: 'ClipFlow, HookScope',
    guide: guide('hire-freelance-nodejs-developer'),
  },
  {
    title: 'Fast websites and portfolios',
    body: 'Editorial, quick-loading sites for studios and small businesses, built so search engines can read every page.',
    proof: 'Keepsake, Saffron Studio',
    guide: guide('photographer-website-checklist'),
  },
  {
    title: 'Fixes, rescues and maintenance',
    body: 'Taking over an unfinished project, fixing what is slow or broken, and keeping a live product updated.',
    proof: 'Hourly, at the same rate',
    guide: guide('take-over-unfinished-web-project'),
  },
]

const steps = [
  ['Tell me about it', 'A few lines about what you need, or a one-page brief. I reply with questions.'],
  ['A short call', 'Booked online at a time that suits you. We agree on what the first version must do, and what can wait.'],
  ['A written estimate', 'Hours per feature, what is excluded, and the milestones. You can see what each piece costs.'],
  ['Build in small slices', 'A preview link you can open every week. Code, hosting and accounts stay in your name from day one.'],
  ['Hand over', 'Documentation, a tested backup, and everything you need to run it without me.'],
]

const faqs: [string, React.ReactNode][] = [
  [
    'Do you work with clients outside India?',
    <>Yes. My rate is ${rate.usd} an hour for clients outside India. I'm on IST (UTC+5:30), which overlaps well with Europe and less with the Americas, so we agree on fixed call times. Here's <a href={guide('hire-freelance-developer-india-remotely')}>how that works</a>.</>,
  ],
  [
    'Who owns the code?',
    <>You do. Ownership is assigned to you in writing once the work is paid for, and the repository, hosting and domain are in your accounts throughout. See the <a href={guide('freelance-web-development-contract')}>contract checklist</a>.</>,
  ],
  [
    'Can you work on an existing codebase?',
    <>Yes. I start with a short, paid review so the estimate is based on what's really there. Read <a href={guide('take-over-unfinished-web-project')}>taking over an unfinished project</a>.</>,
  ],
  [
    'Why hourly instead of a fixed price?',
    <>You only pay for the work done, and you can change direction without a renegotiation. Every estimate is still broken down by feature, so there are no surprises. Here's <a href={guide('fixed-price-vs-hourly-web-development')}>the trade-off explained</a>.</>,
  ],
  [
    'What do you need to give me an estimate?',
    <>Who will use it, the three things they must be able to do, your deadline and a budget range. The <a href={guide('website-project-brief-template')}>brief template</a> covers it.</>,
  ],
]

const work = ['Dorayme', 'ClipFlow', 'HookScope', 'Sniplink', 'DocSense', 'Keepsake']
  .map((title) => projects.find((p) => p.title === title))
  .filter((p) => p !== undefined)

const field = 'mt-2 block w-full border border-rule-strong bg-paper px-3 py-2.5 font-sans text-base tracking-normal normal-case text-ink outline-none placeholder:text-muted focus:border-accent'

export function HirePage() {
  return (
    <Layout>
      <div className={`${shell} pt-16 md:pt-24`}>
        <p className="label" {...reveal(0.1)}>Freelance · {site.location}</p>
        <h1 className="mt-5 font-serif text-[clamp(2.9rem,7.5vw,7rem)] leading-[0.96] tracking-[-0.02em]">
          <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
            <span className="block" data-line style={{ '--d': '0.15s' } as React.CSSProperties}>Hire a freelance full</span>
          </span>
          <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
            <span className="block" data-line style={{ '--d': '0.27s' } as React.CSSProperties}>stack <em className="text-accent">developer.</em></span>
          </span>
        </h1>
        <div className="mt-8 grid grid-cols-12 gap-x-6 gap-y-8">
          <p className="col-span-12 text-lg leading-relaxed text-ink-2 md:col-span-7 md:text-xl md:leading-[1.5]" {...reveal(0.6)}>
            I'm {site.name}, a full stack engineer in {site.location}. I build SaaS products, web apps, payment and AI integrations for founders and small businesses, end to end, and hand them over properly.
          </p>
          <div className="col-span-12 flex flex-wrap items-start gap-3 md:col-span-4 md:col-start-9 md:justify-end" {...reveal(0.72)}>
            <a href="#enquiry" className="group inline-flex items-center gap-2 bg-ink px-5 py-3 text-sm font-medium text-paper transition-transform active:scale-[0.97]">
              Start an enquiry <Arrow className="rotate-90 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
            <a href={site.booking} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-rule-strong px-5 py-3 text-sm font-medium transition-[background-color,transform] hover:bg-paper-2 active:scale-[0.97]">
              Book a call <Arrow className="text-accent" />
            </a>
          </div>
        </div>
      </div>

      <section aria-labelledby="services" className={`${shell} pt-20 md:pt-28`}>
        <h2 id="services" {...reveal()} className="pb-8 font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] leading-none">What I build</h2>
        <ul className="grid border-t border-rule md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.title} {...reveal((i % 3) * 0.08)} className="group flex flex-col border-b border-rule py-8 md:px-6 md:odd:pl-0 lg:px-6 lg:[&:nth-child(3n+1)]:pl-0">
              <h3 className="font-serif text-[1.9rem] leading-[1.08] transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-2">{s.body}</p>
              <p className="label mt-5">Built: {s.proof}</p>
              <a href={s.guide} className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium">
                Read the guide <Arrow className="text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="rates" aria-labelledby="rates-title" className={`${shell} scroll-mt-24 pt-20 md:pt-28`}>
        <div {...reveal()} className="grid grid-cols-12 gap-x-6 gap-y-8 border-y border-rule-strong py-10 md:py-14">
          <h2 id="rates-title" className="col-span-12 font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] leading-none md:col-span-4">Rates</h2>
          <dl className="col-span-12 grid grid-cols-2 gap-6 md:col-span-4">
            <div>
              <dt className="label">In India</dt>
              <dd className="mt-2 font-serif text-[clamp(2.5rem,5vw,4rem)] leading-none whitespace-nowrap tabular">₹{rate.inr.toLocaleString('en-IN')}</dd>
              <dd className="mt-2 text-sm text-ink-2">per hour</dd>
            </div>
            <div>
              <dt className="label">Outside India</dt>
              <dd className="mt-2 font-serif text-[clamp(2.5rem,5vw,4rem)] leading-none whitespace-nowrap tabular">${rate.usd}</dd>
              <dd className="mt-2 text-sm text-ink-2">per hour</dd>
            </div>
          </dl>
          <ul className="col-span-12 space-y-3 leading-relaxed text-ink-2 md:col-span-4">
            <li>Every estimate is broken down in hours per feature.</li>
            <li>Larger work is split into milestones you can check before the next one starts.</li>
            <li>Not sure about the budget? Try the <a href="/cost-calculator" className="underline decoration-accent underline-offset-4">cost calculator</a>, or read <a href={guide('freelance-web-developer-cost-india')} className="underline decoration-accent underline-offset-4">what projects typically cost</a>.</li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="process" className={`${shell} pt-20 md:pt-28`}>
        <h2 id="process" {...reveal()} className="pb-8 font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] leading-none">How we'd work</h2>
        <ol className="border-t border-rule">
          {steps.map(([title, body], i) => (
            <li key={title} {...reveal(i * 0.06)} className="group grid grid-cols-12 gap-x-6 gap-y-1 border-b border-rule py-6">
              <span className="label tabular col-span-12 text-accent md:col-span-1">0{i + 1}</span>
              <h3 className="col-span-12 font-serif text-[1.75rem] leading-tight transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5 md:col-span-4">{title}</h3>
              <p className="col-span-12 leading-relaxed text-ink-2 md:col-span-6 md:col-start-7">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="work" className={`${shell} pt-20 md:pt-28`}>
        <h2 id="work" {...reveal()} className="pb-8 font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] leading-none">Recent work</h2>
        <ul className="grid border-t border-rule md:grid-cols-2">
          {work.map((p, i) => (
            <li key={p.title} {...reveal((i % 2) * 0.08)} className="group border-b border-rule py-7 md:px-6 md:odd:pl-0 md:even:border-l">
              <h3 className="font-serif text-[2rem] leading-none transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-2">{p.summary.split('. ')[0].replace(/\.$/, '')}.</p>
              <p className="mt-4 font-mono text-xs text-muted">{p.stack.slice(0, 4).join(' · ')}</p>
              <p className="mt-4 flex gap-5 text-sm font-medium">
                {caseStudies.some((s) => s.project === p.title) && (
                  <a href={`${workPath}/${caseStudies.find((s) => s.project === p.title)!.slug}`} className="inline-flex items-center gap-1.5">Case study <Arrow className="text-accent" /></a>
                )}
                {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5">Live <Arrow className="text-accent" /></a>}
                {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5">GitHub <Arrow className="text-accent" /></a>}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
          <a href={workPath} className="inline-flex items-center gap-1.5">All case studies <Arrow className="text-accent" /></a>
          <a href="/#experience" className="inline-flex items-center gap-1.5">Full experience <Arrow className="text-accent" /></a>
        </p>
      </section>

      <section aria-labelledby="faq" className={`${shell} pt-20 md:pt-28`}>
        <h2 id="faq" {...reveal()} className="pb-8 font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] leading-none">Questions</h2>
        <div className="border-t border-rule">
          {faqs.map(([q, a], i) => (
            <details key={q} {...reveal(i * 0.05)} className="group border-b border-rule">
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-5 font-serif text-[1.6rem] leading-tight [&::-webkit-details-marker]:hidden">
                {q}
                <span aria-hidden className="text-accent transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="faq-answer max-w-[68ch] pb-6 leading-relaxed text-ink-2 [&_a]:underline [&_a]:decoration-accent [&_a]:underline-offset-4">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="enquiry" aria-labelledby="enquiry-title" className={`${shell} scroll-mt-24 pt-20 md:pt-28`}>
        <div className="grid grid-cols-12 gap-x-6 gap-y-8 border-t border-rule-strong pt-10">
          <div className="col-span-12 md:col-span-4" {...reveal()}>
            <h2 id="enquiry-title" className="font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] leading-none">Start an enquiry</h2>
            <p className="mt-4 leading-relaxed text-ink-2">
              Sending opens your email app with your answers filled in. Prefer to write it yourself? Email{' '}
              <a href={`mailto:${site.email}`} className="break-words underline decoration-accent underline-offset-4">{site.email}</a>.
            </p>
            <p className="mt-4 leading-relaxed text-ink-2">
              Rather talk it through?{' '}
              <a href={site.booking} target="_blank" rel="noreferrer" className="underline decoration-accent underline-offset-4">Book a call</a> at a time that suits you.
            </p>
          </div>
          <form
            data-enquiry
            data-to={site.email}
            action={`mailto:${site.email}`}
            method="post"
            encType="text/plain"
            className="col-span-12 grid gap-5 sm:grid-cols-2 md:col-span-7 md:col-start-6"
            {...reveal(0.1)}
          >
            <label className="label text-ink-2!">
              Your name
              <input name="name" required autoComplete="name" className={field} />
            </label>
            <label className="label text-ink-2!">
              Company or project
              <input name="company" autoComplete="organization" className={field} />
            </label>
            <label className="label text-ink-2! sm:col-span-2">
              What do you need?
              <select name="type" className={field} defaultValue="">
                <option value="" disabled>Choose one</option>
                {services.map((s) => <option key={s.title}>{s.title}</option>)}
                <option>Something else</option>
              </select>
            </label>
            <label className="label text-ink-2!">
              Rough budget
              <input name="budget" placeholder="e.g. ₹60,000–₹90,000" className={field} />
            </label>
            <label className="label text-ink-2!">
              Deadline, and why
              <input name="deadline" placeholder="e.g. 1 March, for a launch" className={field} />
            </label>
            <label className="label text-ink-2! sm:col-span-2">
              About the project
              <textarea name="details" required rows={6} placeholder="Who will use it, and the three things they must be able to do." className={field} />
            </label>
            <div className="sm:col-span-2">
              <button type="submit" className="group inline-flex cursor-pointer items-center gap-2 bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-transform active:scale-[0.97]">
                Send enquiry <Arrow className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </form>
        </div>
      </section>
    </Layout>
  )
}
