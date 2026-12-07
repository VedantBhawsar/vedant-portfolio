import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { site } from '../data/content'
import { useIstClock } from '../lib/clock'
import { useScrollTo } from '../lib/smooth'
import { Arrow, EASE, LoopVideo, MaybeLink } from './primitives'
// import { Reel } from './Reel'

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
      <motion.span
        className="block"
        initial={{ y: '112%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1.25, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export function Hero() {
  const go = useScrollTo()
  const time = useIstClock()
  const plate = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: plate, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-9%', '9%'])
  const inset = useTransform(scrollYProgress, [0, 0.42], ['5%', '0%'])
  const clipPath = useTransform(inset, (v) => `inset(0 ${v} 0 ${v})`)

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE },
  })

  return (
    <section id="top" className="pt-24 md:pt-28">
      <div className="mx-auto max-w-[1560px] px-4 md:px-8">
        <motion.div {...fadeUp(0.1)} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-rule pb-3">
          <p className="label">{site.role} — {site.location}</p>
          <p className="label flex items-center gap-2">
            <span className="relative flex size-1.5" aria-hidden>
              <span className="absolute inset-0 animate-ping rounded-full bg-live opacity-60" />
              <span className="relative size-1.5 rounded-full bg-live" />
            </span>
            Available for select engagements
          </p>
        </motion.div>

        <h1 className="pt-8 font-serif text-[clamp(3.6rem,12.2vw,12.5rem)] leading-[0.92] tracking-[-0.025em] md:pt-12">
          <Line delay={0.15}>Systems Built</Line>
          <Line delay={0.27}>
            <span className="md:pl-[1.2em]">to <em className="text-accent">Be Remembered.</em></span>
          </Line>
        </h1>

        <div className="grid grid-cols-12 gap-x-6 gap-y-7 pt-10 pb-12 md:pt-14 md:pb-16">
          <motion.p
            {...fadeUp(0.6)}
            className="col-span-12 text-lg leading-relaxed text-ink-2 md:col-span-6 md:col-start-7 md:text-xl md:leading-[1.5]"
          >
            I design and ship scalable SaaS platforms, AI-powered products, and event-driven backends — end to end, with care for the details that survive real traffic.
          </motion.p>
          <motion.div {...fadeUp(0.72)} className="col-span-12 flex flex-wrap gap-3 md:col-span-6 md:col-start-7">
            <a
              href="#work"
              onClick={(e) => { e.preventDefault(); go('#work') }}
              className="group inline-flex items-center gap-2 bg-ink px-5 py-3 text-sm font-medium text-paper transition-transform active:scale-[0.97]"
            >
              See Recent Work
              <Arrow className="rotate-90 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); go('#contact') }}
              className="inline-flex items-center gap-2 border border-rule-strong px-5 py-3 text-sm font-medium transition-[background-color,transform] hover:bg-paper-2 active:scale-[0.97]"
            >
              Get in touch
            </a>
          </motion.div>
        </div>
      </div>

      {/* <Reel /> */}

      <motion.div ref={plate} style={{ clipPath }} className="relative h-[62vh] min-h-[340px] overflow-hidden bg-paper-2 md:h-[88vh]">
        <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0">
          <LoopVideo src={site.media.heroVideo} label="Silver folds rippling slowly" className="plate size-full object-cover" />
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 bg-linear-to-t from-black/55 to-transparent px-[7%] pt-24 pb-5 md:pb-7">
          <p className="label text-white/85!">Fig. 00 — Full Stack Systems &amp; Architecture</p>
          <p className="label tabular text-white/85!">{time} IST</p>
        </div>
      </motion.div>

      <div className="mx-auto max-w-[1560px] px-4 md:px-8">
        <dl className="grid grid-cols-2 border-b border-rule md:grid-cols-4">
          <Meta term="Practice" value="Full Stack Systems & Architecture" />
          <Meta term="Core Stack" value={site.stack.join(' / ')} />
          <Meta term="Timezone" value="IST (UTC+5:30)" />
          <div className="col-span-2 border-t border-rule py-5 md:col-span-1 md:border-t-0 md:pl-6">
            <dt className="label">Contact</dt>
            <dd className="mt-2 text-sm leading-relaxed">
              <a href={`mailto:${site.email}`} className="link-underline break-all">{site.email}</a>
              <span className="mt-0.5 flex gap-3 text-ink-2">
                {site.socials.slice(0, 2).map((s) => (
                  <MaybeLink key={s.label} href={s.href}>{s.label}</MaybeLink>
                ))}
              </span>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

function Meta({ term, value }: { term: string; value: string }) {
  return (
    <div className="py-5 pr-4 md:border-r md:border-rule md:pl-6 md:first:pl-0 [&:nth-child(2)]:md:pl-6">
      <dt className="label">{term}</dt>
      <dd className="mt-2 text-sm leading-relaxed">{value}</dd>
    </div>
  )
}
