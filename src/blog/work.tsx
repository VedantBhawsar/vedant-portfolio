import { Arrow } from '../components/primitives'
import { projects, site, type Project } from '../data/content'
import { caseStudies, workPath, type CaseStudy } from '../data/work'
import { Layout } from './pages'

const shell = 'mx-auto max-w-[1560px] px-4 md:px-8'
const reveal = (delay = 0) => ({ 'data-reveal': '', style: { '--d': `${delay}s` } as React.CSSProperties })

export const workTitle = 'Case Studies: SaaS, Payments and AI Projects'
export const workDescription = `How ${site.name} built Dorayme, ClipFlow, HookScope, Sniplink and DocSense: the problem, how each one works, and the trade-offs behind it.`
export const studyUrl = (study: CaseStudy) => `${workPath}/${study.slug}`
export const projectFor = (study: CaseStudy): Project => {
  const project = projects.find((p) => p.title === study.project)
  if (!project) throw new Error(`No project titled ${study.project} in content.ts`)
  return project
}

function StudyRow({ study, heading: Title = 'h2' }: { study: CaseStudy; heading?: 'h2' | 'h3' }) {
  const project = projectFor(study)
  return (
    <li className="border-t border-rule" {...reveal()}>
      <a href={studyUrl(study)} className="group grid grid-cols-12 items-baseline gap-x-6 gap-y-2 py-7">
        <span className="label col-span-12 md:col-span-3">{study.kind}</span>
        <span className="col-span-12 md:col-span-8">
          <Title className="font-serif text-[clamp(1.6rem,2.7vw,2.5rem)] leading-[1.1] transition-colors group-hover:text-accent">{study.title}</Title>
          <span className="mt-2 block max-w-[68ch] text-ink-2">{project.summary.split('. ')[0].replace(/\.$/, '')}.</span>
        </span>
      </a>
    </li>
  )
}

export function WorkIndex() {
  return (
    <Layout>
      <div className={`${shell} pt-16 md:pt-24`}>
        <h1 className="max-w-[16ch] font-serif text-[clamp(2.9rem,7.5vw,7rem)] leading-[0.96] tracking-[-0.02em]" {...reveal(0.1)}>
          How I build, <em className="text-accent">case by case.</em>
        </h1>
        <p className="mt-7 mb-14 max-w-[60ch] text-lg leading-relaxed text-ink-2 md:mb-20" {...reveal(0.25)}>
          Products I've built end to end, for a client and on my own. Each write-up covers the problem, how it works, and the decisions behind it.
        </p>
        <ul className="border-b border-rule">
          {caseStudies.map((study) => <StudyRow key={study.slug} study={study} />)}
        </ul>
      </div>
    </Layout>
  )
}

export function StudyPage({ study, html }: { study: CaseStudy; html: string }) {
  const project = projectFor(study)
  const others = caseStudies.filter((s) => s !== study)
  const details: [string, React.ReactNode][] = [
    ['Role', study.role],
    ...(study.built ? [['Built', study.built] as [string, React.ReactNode]] : []),
    ['Stack', project.stack.join(', ')],
    [
      'Links',
      <span key="links" className="flex flex-wrap gap-x-5 gap-y-1">
        {project.live && <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-medium">Live site <Arrow className="text-accent" /></a>}
        {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-medium">Source code <Arrow className="text-accent" /></a>}
      </span>,
    ],
  ]

  return (
    <Layout>
      <article className={`${shell} pt-10 md:pt-16`}>
        <nav aria-label="Breadcrumb" className="label">
          <a href="/">Home</a> / <a href={workPath}>Case studies</a> / {study.project}
        </nav>
        <p className="label mt-10 text-accent" {...reveal(0.05)}>{study.kind}</p>
        <h1 className="mt-4 max-w-[22ch] font-serif text-[clamp(2.6rem,6vw,5.5rem)] leading-none tracking-[-0.015em]" {...reveal(0.12)}>
          {study.title}
        </h1>
        <p className="mt-7 max-w-[62ch] text-lg leading-relaxed text-ink-2 md:text-xl md:leading-[1.5]" {...reveal(0.24)}>{project.summary}</p>

        <dl className={`mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-rule pt-6 ${study.built ? "md:grid-cols-4" : "md:grid-cols-3"}`} {...reveal(0.32)}>
          {details.map(([term, value]) => (
            <div key={term} className="min-w-0">
              <dt className="label">{term}</dt>
              <dd className="mt-2 text-sm leading-relaxed">{value}</dd>
            </div>
          ))}
        </dl>

        {project.screenshot && (
          <figure className="mt-12 overflow-hidden bg-paper-2 ring-1 ring-rule ring-inset" {...reveal(0.1)}>
            <img src={project.image} alt={project.alt} width={1440} height={1114} className="aspect-[16/10] w-full object-cover object-top" />
          </figure>
        )}

        <ul className="mt-12 grid grid-cols-1 border-y border-rule-strong sm:grid-cols-3">
          {study.facts.map(([value, label], i) => (
            <li key={label} className="border-rule py-6 sm:px-6 sm:first:pl-0 sm:[&+&]:border-l max-sm:[&+&]:border-t" {...reveal(i * 0.08)}>
              <p className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] leading-none whitespace-nowrap">{value}</p>
              <p className="mt-2 text-sm text-ink-2">{label}</p>
            </li>
          ))}
        </ul>

        <div className="mt-14 grid grid-cols-12 gap-x-6">
          <div className="col-span-12 min-w-0 lg:col-span-8 lg:col-start-3">
            <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
            <aside className="mt-16 max-w-[68ch] border-y border-rule-strong py-8" {...reveal()}>
              <p className="font-serif text-3xl leading-tight">Need something like this built?</p>
              <p className="mt-3 leading-relaxed text-ink-2">
                I take on freelance projects for founders and small businesses. Tell me what you need, and I'll reply with questions and a written estimate.
              </p>
              <p className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
                <a href="/hire#enquiry" className="inline-flex items-center gap-2 bg-ink px-5 py-3 text-paper transition-transform active:scale-[0.97]">Start an enquiry <Arrow /></a>
                <a href={site.booking} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 py-3">Book a call <Arrow className="text-accent" /></a>
                <a href="/hire" className="inline-flex items-center gap-1.5 py-3">Rates and how I work <Arrow className="text-accent" /></a>
              </p>
            </aside>
          </div>
        </div>
      </article>

      <section className={`${shell} pt-20`}>
        <h2 className="pb-6 font-serif text-4xl" {...reveal()}>More case studies</h2>
        <ul className="border-b border-rule">
          {others.map((s) => <StudyRow key={s.slug} study={s} heading="h3" />)}
        </ul>
      </section>
    </Layout>
  )
}
