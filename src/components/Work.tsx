import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { earlierWork, projects, type Project } from '../data/content'
import { caseStudies, workPath } from '../data/work'
import { Arrow, EASE, MaybeLink, Reveal, SectionHead } from './primitives'

const study = (project: Project) => caseStudies.find((s) => s.project === project.title)

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%'])
  const flip = index % 2 === 1
  const num = String(index + 1).padStart(2, '0')

  return (
    <article className="group grid grid-cols-12 gap-x-6 gap-y-6 border-t border-rule py-10 md:py-16">
      <div ref={ref} className={`col-span-12 md:col-span-6 ${flip ? 'md:col-start-1' : 'md:order-2 md:col-start-7'}`}>
        <motion.div
          className="relative aspect-[3/2] overflow-hidden bg-paper-2 after:pointer-events-none after:absolute after:inset-0 after:ring-1 after:ring-rule after:ring-inset"
          initial={{ clipPath: 'inset(100% 0 0 0)' }}
          whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
          viewport={{ once: true, margin: '-12% 0px' }}
          transition={{ duration: 1.3, ease: EASE }}
        >
          <motion.img
            style={{ y }}
            src={project.image}
            alt={project.alt}
            loading="lazy"
            decoding="async"
            className={`absolute -inset-y-[8%] h-[116%] w-full object-cover ${project.screenshot ? 'object-top' : 'plate'}`}
          />
        </motion.div>
      </div>

      <div className={`col-span-12 flex flex-col md:col-span-5 ${flip ? 'md:col-start-8' : 'md:col-start-1'}`}>
        <Reveal>
          <p className="label tabular">
            <span className="text-accent">{num}</span> / {String(projects.length).padStart(2, '0')}
          </p>
          <h3 className="mt-3 font-serif text-[clamp(2.5rem,4.8vw,4.5rem)] leading-none tracking-[-0.015em]">
            {project.title}
          </h3>
          <p className="mt-5 text-[1.0625rem] leading-relaxed text-ink-2">{project.summary}</p>
          <p className="mt-6 font-mono text-xs leading-relaxed text-muted">{project.stack.join(' · ')}</p>
          <div className="mt-5 flex gap-5 text-sm">
            {study(project) && (
              <a href={`${workPath}/${study(project)!.slug}`} className="inline-flex items-center gap-1.5 font-medium">
                Case study <Arrow className="text-accent" />
              </a>
            )}
            <ProjectLink label="Live" href={project.live} />
            {project.github && <ProjectLink label="GitHub" href={project.github} />}
          </div>
        </Reveal>
      </div>
    </article>
  )
}

function ProjectLink({ label, href }: { label: string; href?: string }) {
  return (
    <MaybeLink href={href} className="inline-flex items-center gap-1.5 font-medium">
      {label} <Arrow className="text-accent" />
    </MaybeLink>
  )
}

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-[1560px] scroll-mt-20 px-4 pt-24 md:px-8 md:pt-40">
      <SectionHead index="01" kicker="Recent Work" title="Selected Projects" />
      <div>
        {projects.map((p, i) => (
          <ProjectRow key={p.title} project={p} index={i} />
        ))}
      </div>
      <div className="grid grid-cols-12 gap-x-6 gap-y-4 border-t border-rule-strong pt-8">
        <p className="label col-span-12 md:col-span-3">Earlier Work</p>
        <ul className="col-span-12 md:col-span-9">
          {earlierWork.map((w) => (
            <li key={w.title} className="flex items-baseline justify-between gap-4 border-b border-rule py-3.5 last:border-b-0">
              <span className="font-serif text-2xl md:text-3xl">{w.title}</span>
              <span className="flex shrink-0 items-center gap-3 text-sm">
                {w.note && <span className="label">{w.note}</span>}
                <ProjectLink label="Live" href={w.live} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
