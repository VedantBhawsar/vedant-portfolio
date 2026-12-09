import { useState } from 'react'
import { site } from '../data/content'
import { track } from '../lib/analytics'
import { Arrow, LoopVideo, MaybeLink, Reveal } from './primitives'

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      track('copy_email', { link_location: 'contact' })
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  return (
    <section id="contact" className="mt-24 scroll-mt-16 md:mt-40">
      <div className="relative isolate overflow-hidden bg-[#0f0e0c] text-[#f2ede3]">
        <LoopVideo
          src={site.media.contactVideo}
          label="Aerial view of surf breaking over dark water"
          className="absolute inset-0 -z-20 size-full object-cover opacity-60 saturate-[0.35]"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#0f0e0c] via-[#0f0e0c]/45 to-[#0f0e0c]/25" aria-hidden />

        <div className="mx-auto max-w-[1560px] px-4 pt-20 pb-12 md:px-8 md:pt-32">
          <p className="label text-[#f2ede3]/75!">
            <span className="tabular">07</span> — Contact
          </p>
          <Reveal>
            <h2 className="mt-6 font-serif text-[clamp(5rem,19vw,20rem)] leading-[0.86] tracking-[-0.03em]">
              Let's <em>Talk.</em>
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-12 gap-x-6 gap-y-8 md:mt-24">
            <p className="col-span-12 text-lg leading-relaxed text-[#f2ede3]/85 md:col-span-5">
              Drop me a DM — always up for a tech talk, a side project, or a new opportunity. I read everything that lands in my inbox.
            </p>
            <div className="col-span-12 md:col-span-6 md:col-start-7">
              <p className="label text-[#f2ede3]/70!">Email</p>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-5 gap-y-2">
                <a href={`mailto:${site.email}`} className="link-underline font-serif text-[clamp(1.6rem,3.1vw,3rem)] leading-tight break-all">
                  {site.email}
                </a>
                <button type="button" onClick={copy} className="label min-h-11 cursor-pointer text-[#f2ede3]/80! hover:text-[#f2ede3]!">
                  <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <ul className="mt-5 flex gap-6 text-sm">
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <MaybeLink href={s.href} className="inline-flex items-center gap-1.5">
                      {s.label} <Arrow />
                    </MaybeLink>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={site.booking} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[#f2ede3] px-5 py-3 text-sm font-medium text-[#0f0e0c] transition-transform active:scale-[0.97]">
                  Book a call <Arrow />
                </a>
                <a href="/hire" className="inline-flex items-center gap-2 border border-[#f2ede3]/40 px-5 py-3 text-sm font-medium transition-colors hover:bg-[#f2ede3]/10">
                  Hiring for a project? Rates and how I work <Arrow />
                </a>
              </div>
            </div>
          </div>

          <footer className="mt-20 flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-[#f2ede3]/20 pt-5">
            <p className="label text-[#f2ede3]/70!">© 2026 {site.name}</p>
            <p className="label text-[#f2ede3]/70!">Handcrafted in {site.location}</p>
          </footer>
        </div>
      </div>
    </section>
  )
}
