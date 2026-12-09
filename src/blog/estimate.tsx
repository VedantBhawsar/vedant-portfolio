import { Arrow } from '../components/primitives'
import { site } from '../data/content'
import { blogPath } from '../data/posts'
import { bases, designs, estimate, features, hoursPerWeek, launchShare, money, rate, weekRange, type Item } from '../data/estimate'
import { Layout } from './pages'

export const estimateTitle = 'Web App Cost Calculator for India and Abroad'
export const estimateDescription =
  'Estimate what your website or web app will cost to build. Pick features, see the hours and the price in rupees or dollars, and get a timeline.'

const shell = 'mx-auto max-w-[1560px] px-4 md:px-8'
const reveal = (delay = 0) => ({ 'data-reveal': '', style: { '--d': `${delay}s` } as React.CSSProperties })
const range = ([low, high]: [number, number]) => (low === high ? `${low}` : `${low}–${high}`)

// The page is server-rendered with this starting choice, so it reads well without JavaScript.
const start = { base: 'app', design: 'have' }
const initial = estimate(start.base, [], start.design)

function Choice({ item, type, name, checked }: { item: Item; type: 'radio' | 'checkbox'; name: string; checked?: boolean }) {
  return (
    <label className="group flex cursor-pointer gap-4 border-b border-rule py-4 has-[:checked]:text-ink has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent">
      <input type={type} name={name} value={item.id} defaultChecked={checked} className="peer mt-1.5 size-4 shrink-0 cursor-pointer accent-[var(--color-accent)]" />
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline justify-between gap-4">
          <span className="font-medium">{item.label}</span>
          <span className="label shrink-0 tabular text-ink-2!">{item.hours[1] ? `${range(item.hours)} h` : 'Included'}</span>
        </span>
        <span className="mt-1 block text-sm leading-relaxed text-ink-2">{item.detail}</span>
      </span>
    </label>
  )
}

function Group({ title, note, children, delay = 0 }: { title: string; note?: string; children: React.ReactNode; delay?: number }) {
  return (
    <fieldset className="mt-12 first:mt-0" {...reveal(delay)}>
      <legend className="font-serif text-[clamp(1.8rem,3vw,2.5rem)] leading-tight">{title}</legend>
      {note && <p className="mt-1 text-sm text-ink-2">{note}</p>}
      <div className="mt-4 border-t border-rule">{children}</div>
    </fieldset>
  )
}

export function EstimatePage() {
  return (
    <Layout>
      <div className={`${shell} pt-16 pb-14 md:pt-24 lg:pb-0`}>
        <p className="label" {...reveal(0.05)}>Free tool · No sign-up</p>
        <h1 className="mt-5 max-w-[15ch] font-serif text-[clamp(2.9rem,7.5vw,7rem)] leading-[0.96] tracking-[-0.02em]" {...reveal(0.12)}>
          What will your web app <em className="text-accent">cost?</em>
        </h1>
        <p className="mt-7 max-w-[60ch] text-lg leading-relaxed text-ink-2 md:text-xl md:leading-[1.5]" {...reveal(0.24)}>
          Pick what you're building and the features it needs. You'll get a range of hours, a price at my rate of ₹{rate.INR.toLocaleString('en-IN')} or ${rate.USD} an hour, and a rough timeline.
        </p>

        <form data-estimate className="mt-14 grid grid-cols-12 gap-x-6 gap-y-12 md:mt-20">
          <div className="col-span-12 lg:col-span-7">
            <Group title="1. What are you building?">
              {bases.map((b) => <Choice key={b.id} item={b} type="radio" name="base" checked={b.id === start.base} />)}
            </Group>
            <Group title="2. What should it do?" note="Tick everything the first version needs. Leave out what can wait.">
              {features.map((f) => <Choice key={f.id} item={f} type="checkbox" name="feature" />)}
            </Group>
            <Group title="3. Do you have designs?">
              {designs.map((d) => <Choice key={d.id} item={d} type="radio" name="design" checked={d.id === start.design} />)}
            </Group>
          </div>

          <aside id="result" aria-labelledby="result-title" className="col-span-12 scroll-mt-24 lg:sticky lg:top-24 lg:col-span-4 lg:col-start-9 lg:self-start">
            <div className="border border-rule-strong bg-paper-2/60 p-6 md:p-8">
              <div className="flex items-center justify-between gap-4">
                <h2 id="result-title" className="label">Your estimate</h2>
                <fieldset className="flex border border-rule-strong text-xs">
                  <legend className="sr-only">Currency</legend>
                  {(['INR', 'USD'] as const).map((c) => (
                    <label key={c} className="cursor-pointer px-3 py-1.5 has-[:checked]:bg-ink has-[:checked]:text-paper has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent">
                      <input type="radio" name="currency" value={c} defaultChecked={c === 'INR'} className="sr-only" />
                      {c === 'INR' ? '₹ INR' : '$ USD'}
                    </label>
                  ))}
                </fieldset>
              </div>
              <p className="mt-6 font-serif text-[clamp(2.1rem,2.9vw,2.75rem)] leading-[1.05] tabular" aria-live="polite" data-out="price">
                {money(initial.hours[0], 'INR')}–{money(initial.hours[1], 'INR')}
              </p>
              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-rule pt-5 text-sm">
                <div>
                  <dt className="label">Hours</dt>
                  <dd className="mt-1 tabular" data-out="hours">{range(initial.hours)}</dd>
                </div>
                <div>
                  <dt className="label">Timeline</dt>
                  <dd className="mt-1 tabular" data-out="weeks">{weekRange(initial.hours)}</dd>
                </div>
              </dl>
              <details className="mt-5 border-t border-rule pt-4 text-sm">
                <summary className="cursor-pointer font-medium">See the breakdown</summary>
                <ul className="mt-3 space-y-1.5 text-ink-2" data-out="items">
                  {initial.items.map((i) => (
                    <li key={i.id} className="flex justify-between gap-4"><span>{i.label}</span><span className="tabular">{range(i.hours)} h</span></li>
                  ))}
                  <li className="flex justify-between gap-4"><span>Testing and launch</span><span className="tabular">{range(initial.launch)} h</span></li>
                </ul>
              </details>
              <button type="button" data-send className="group mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-ink px-5 py-3.5 text-sm font-medium text-paper transition-transform active:scale-[0.97]">
                Send me this estimate <Arrow className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <a href={site.booking} target="_blank" rel="noreferrer" className="mt-3 inline-flex w-full items-center justify-center gap-2 border border-rule-strong px-5 py-3 text-sm font-medium transition-[background-color,transform] hover:bg-paper active:scale-[0.97]">
                Or book a call <Arrow className="text-accent" />
              </a>
              <p className="mt-4 text-xs leading-relaxed text-ink-2">
                A planning range, not a quote. Timeline assumes {hoursPerWeek} focused hours a week. I'll reply with questions and a written estimate per feature.
              </p>
            </div>
          </aside>
        </form>

        {/* A summary that follows the reader on small screens. */}
        <a href="#result" data-out="bar" className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-rule-strong bg-paper/95 px-4 py-3 text-sm backdrop-blur-md lg:hidden">
          <span><span className="label mr-2">Estimate</span><span className="font-medium tabular" data-out="bar-price">{money(initial.hours[0], 'INR')}–{money(initial.hours[1], 'INR')}</span></span>
          <span className="inline-flex items-center gap-1.5 font-medium">Details <Arrow className="rotate-90 text-accent" /></span>
        </a>

        <section aria-labelledby="how" className="mt-24 grid grid-cols-12 gap-x-6 gap-y-6 border-t border-rule-strong pt-10 md:mt-32">
          <h2 id="how" className="col-span-12 font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] leading-none md:col-span-4" {...reveal()}>How the numbers work</h2>
          <div className="prose col-span-12 md:col-span-7 md:col-start-6" {...reveal(0.1)}>
            <p>Each feature has a range of hours, based on projects of that size. The low end assumes clear requirements and content that's ready on time. The high end allows for the usual unknowns.</p>
            <p>Testing, fixes and launch add about {Math.round(launchShare * 100)}% on top of the build. The price is the hours multiplied by my hourly rate: ₹{rate.INR.toLocaleString('en-IN')} in India, or ${rate.USD} outside India. Hosting, domains, paid APIs and app store fees are separate.</p>
            <p>Hours aren't weeks. A freelancer rarely gives one client 40 hours a week, so the timeline assumes {hoursPerWeek}. Waiting for content, feedback or third-party approval adds to it. Here's <a href={`${blogPath}/how-long-does-it-take-to-build-a-web-app`}>how long web apps really take</a>.</p>
            <p>The cheapest way to cut the price is to cut the first version. Launch with the one feature people come for and add the rest once you know they use it. Read <a href={`${blogPath}/saas-mvp-freelance-developer`}>how to scope an MVP</a> and <a href={`${blogPath}/freelance-web-developer-cost-india`}>what a freelance web developer costs in India</a>.</p>
          </div>
        </section>
      </div>
    </Layout>
  )
}
