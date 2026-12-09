import { motion, useScroll, useTransform } from 'motion/react'
import { useId, useRef, useState } from 'react'
import { about, education, experience, focus, site, toolkit, writing, type Job } from '../data/content'
import { blogPath, listedPosts } from '../data/posts'
import { Arrow, EASE, MaybeLink, Reveal, SectionHead } from './primitives'

const shell = 'mx-auto max-w-[1560px] scroll-mt-20 px-4 pt-24 md:px-8 md:pt-40'

/** Starts in grayscale and gains color as it scrolls up the screen. */
function Portrait() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 95%', 'start 45%'] })
  const filter = useTransform(scrollYProgress, [0, 1], ['grayscale(1)', 'grayscale(0)'])

  return (
    <figure ref={ref} className="w-40 md:w-full">
      <motion.img
        src={site.media.portrait}
        alt={`${site.name}'s avatar`}
        width={453}
        height={453}
        loading="lazy"
        decoding="async"
        style={{ filter }}
        className="portrait aspect-square w-full object-cover"
      />
      <figcaption className="label mt-2">{site.name}</figcaption>
    </figure>
  )
}

export function About() {
  return (
    <section id="about" className={shell}>
      <SectionHead index="00" kicker="About" title="The Short" />
      <div className="grid grid-cols-12 gap-x-6 gap-y-10">
        <Reveal className="col-span-12 md:col-span-2 md:row-span-2">
          <Portrait />
        </Reveal>
        <Reveal className="col-span-12 md:col-span-9 md:col-start-4">
          <p className="font-serif text-[clamp(1.9rem,3.6vw,3.25rem)] leading-[1.14] tracking-[-0.01em]">{about.lede}</p>
        </Reveal>
        <Reveal className="col-span-12 md:col-span-5 md:col-start-4" delay={0.08}>
          <div className="space-y-4 text-[1.0625rem] leading-relaxed text-ink-2">
            {about.body.map((p) => <p key={p}>{p}</p>)}
          </div>
        </Reveal>
        <Reveal className="col-span-12 md:col-span-3 md:col-start-10" delay={0.14}>
          <dl>
            {about.facts.map((f) => (
              <div key={f.k} className="border-t border-rule py-3">
                <dt className="label">{f.k}</dt>
                <dd className="mt-1 text-sm">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}

function JobRow({ job, open, onToggle }: { job: Job; open: boolean; onToggle: () => void }) {
  const id = useId()
  return (
    <li className="border-t border-rule">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={id}
          className="group grid w-full cursor-pointer grid-cols-12 items-baseline gap-x-6 gap-y-1 py-6 text-left md:py-8"
        >
          <span className="label tabular col-span-12 md:col-span-3">{job.when}</span>
          <span className="col-span-10 col-start-1 row-start-2 font-serif text-[clamp(2rem,3.8vw,3.5rem)] leading-none tracking-[-0.01em] transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5 md:col-span-5 md:col-start-auto md:row-start-auto">
            {job.company}
          </span>
          <span className="col-span-10 col-start-1 row-start-3 mt-1 text-sm text-ink-2 md:col-span-3 md:col-start-auto md:row-start-auto md:mt-0">
            {job.role}
            {job.current && <span className="ml-2 text-accent">Ongoing</span>}
          </span>
          <span className="col-span-2 col-start-11 row-start-2 self-center justify-self-end md:col-span-1 md:col-start-auto md:row-start-auto md:self-auto" aria-hidden>
            <svg viewBox="0 0 14 14" width="14" height="14" className={`transition-transform duration-500 ease-out-expo ${open ? 'rotate-45' : ''}`}>
              <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </span>
        </button>
      </h3>
      {/* Always rendered, so collapsed roles stay in the prerendered HTML for crawlers. */}
      <motion.div
        id={id}
        data-collapsible
        className="overflow-hidden"
        initial={false}
        inert={!open}
        animate={open ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.55, ease: EASE }}
      >
        <div className="grid grid-cols-12 gap-x-6 pb-9">
          <p className="label col-span-12 pb-3 md:col-span-3">{job.where}</p>
          <ul className="col-span-12 space-y-3 text-[1.0625rem] leading-relaxed text-ink-2 md:col-span-8">
            {job.points.map((p) => (
              <li key={p} className="relative pl-5 before:absolute before:top-[0.72em] before:left-0 before:h-px before:w-2.5 before:bg-accent">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </li>
  )
}

export function Experience() {
  const [open, setOpen] = useState(0)
  return (
    <section id="experience" className={shell}>
      <SectionHead index="02" kicker="Experience" title="Where I've Worked" />
      <div className="grid grid-cols-12 gap-x-6 pb-10">
        <Reveal className="col-span-12 md:col-span-6 md:col-start-4">
          <p className="text-lg leading-relaxed text-ink-2">
            Five years of shipping across early-stage products and product companies — full stack, end to end.
          </p>
        </Reveal>
      </div>
      <ul className="border-b border-rule">
        {experience.map((job, i) => (
          <JobRow key={job.company} job={job} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
        ))}
      </ul>
    </section>
  )
}

export function Focus() {
  const numerals = ['i', 'ii', 'iii']
  return (
    <section id="focus" className={shell}>
      <SectionHead index="03" kicker="What I Do" title="Areas of Focus" />
      <div className="grid border-t border-rule md:grid-cols-3">
        {focus.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.08} className="border-b border-rule py-8 md:border-b-0 md:border-l md:px-7 md:py-10 md:first:border-l-0 md:first:pl-0">
            <span className="font-serif text-3xl text-accent italic">{numerals[i]}.</span>
            <h3 className="mt-14 font-serif text-[2.25rem] leading-[1.04] md:mt-24">{f.title}</h3>
            <p className="mt-4 leading-relaxed text-ink-2">{f.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function MarqueeGroup({ items }: { items: string[] }) {
  return (
    <div className="flex shrink-0 items-baseline">
      {items.map((t) => (
        <span key={t} className="flex items-baseline font-serif text-[clamp(2.75rem,7vw,6.5rem)] leading-[1.15] whitespace-nowrap">
          {t}
          <span className="px-[0.4em] text-[0.5em] text-accent">✦</span>
        </span>
      ))}
    </div>
  )
}

function MarqueeRow({ items, reverse, duration }: { items: string[]; reverse?: boolean; duration: string }) {
  return (
    <div className="marquee overflow-hidden motion-reduce:hidden" aria-hidden>
      <div
        className="marquee-track flex w-max will-change-transform"
        style={{ '--marquee-duration': duration, '--marquee-direction': reverse ? 'reverse' : 'normal' } as React.CSSProperties}
      >
        <MarqueeGroup items={items} />
        <MarqueeGroup items={items} />
      </div>
    </div>
  )
}

export function Toolkit() {
  const mid = Math.ceil(toolkit.length / 2)
  return (
    <section id="toolkit" className="scroll-mt-20 pt-24 md:pt-40">
      <div className="mx-auto max-w-[1560px] px-4 md:px-8">
        <SectionHead index="04" kicker="Skills & Tools" title="The Toolkit" />
      </div>
      <div className="border-y border-rule py-4 md:py-6">
        <MarqueeRow items={toolkit.slice(0, mid)} duration="70s" />
        <MarqueeRow items={toolkit.slice(mid)} duration="80s" reverse />
      </div>
      <ul className="sr-only motion-reduce:not-sr-only motion-reduce:mx-auto motion-reduce:flex motion-reduce:max-w-[1560px] motion-reduce:flex-wrap motion-reduce:gap-x-4 motion-reduce:gap-y-1 motion-reduce:px-8 motion-reduce:pt-6">
        {toolkit.map((t) => <li key={t}>{t}</li>)}
      </ul>
    </section>
  )
}

export function Education() {
  return (
    <section id="education" className={shell}>
      <SectionHead index="05" kicker="Education" title="Academics" />
      <Reveal>
        <div className="grid grid-cols-12 items-baseline gap-x-6 gap-y-2 border-y border-rule py-7">
          <p className="label tabular col-span-12 md:col-span-3">{education.when}</p>
          <div className="col-span-12 md:col-span-7">
            <h3 className="font-serif text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.08]">{education.degree}</h3>
            <p className="mt-2 text-ink-2">{education.school}</p>
          </div>
          <p className="label tabular col-span-12 md:col-span-2 md:justify-self-end">{education.grade}</p>
        </div>
      </Reveal>
    </section>
  )
}

export function Writing() {
  const entries = [
    ...listedPosts.slice(0, 4).map((p) => ({ title: p.title, excerpt: p.description, href: `${blogPath}/${p.slug}`, label: p.section })),
    ...writing.posts.map((p) => ({ ...p, label: `${p.date} · Medium` })),
  ]
  return (
    <section id="writing" className={shell}>
      <SectionHead
        index="06"
        kicker="Writing"
        title="Field Notes"
        aside={
          <MaybeLink href={blogPath} className="inline-flex items-center gap-1.5 text-sm font-medium">
            All {listedPosts.length} guides <Arrow className="text-accent" />
          </MaybeLink>
        }
      />
      <ul className="border-b border-rule">
        {entries.map((post) => (
          <li key={post.title} className="border-t border-rule">
            <MaybeLink href={post.href} className="group grid grid-cols-12 items-baseline gap-x-6 gap-y-2 py-7">
              <span className="label tabular col-span-12 md:col-span-3">{post.label}</span>
              <span className="col-span-12 md:col-span-8">
                <span className="block font-serif text-[clamp(1.6rem,2.7vw,2.5rem)] leading-[1.1] transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5">
                  {post.title}
                </span>
                <span className="mt-2 block text-ink-2">{post.excerpt}</span>
              </span>
            </MaybeLink>
          </li>
        ))}
      </ul>
      <MaybeLink href={writing.mediumHref} className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium">
        More on Medium <Arrow className="text-accent" />
      </MaybeLink>
    </section>
  )
}
