import { motion } from 'motion/react'
import { useEffect, useRef, type ReactNode } from 'react'

export const EASE = [0.16, 1, 0.3, 1] as const

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" width="11" height="11" fill="none" aria-hidden className={className}>
      <path d="M2.5 9.5 9.5 2.5M4 2.5h5.5V8" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

/** Renders a link only when there is a real destination. */
export function MaybeLink({
  href,
  children,
  className,
}: {
  href?: string
  children: ReactNode
  className?: string
}) {
  if (!href || href === '#') return <span className={className}>{children}</span>
  const external = /^https?:/.test(href)
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {children}
    </a>
  )
}

export function SectionHead({
  index,
  kicker,
  title,
  aside,
}: {
  index: string
  kicker: string
  title: string
  aside?: ReactNode
}) {
  return (
    <header className="grid grid-cols-12 items-end gap-x-6 gap-y-3 pb-10 md:pb-16">
      <p className="label col-span-12 md:col-span-3 md:self-start md:pt-3">
        <span className="tabular text-accent">{index}</span> — {kicker}
      </p>
      <Reveal className="col-span-12 md:col-span-7">
        <h2 className="font-serif text-[clamp(2.75rem,6.5vw,5.75rem)] leading-[0.98] tracking-[-0.015em]">
          {title}
        </h2>
      </Reveal>
      {aside && <div className="col-span-12 md:col-span-2 md:justify-self-end">{aside}</div>}
    </header>
  )
}

/** Muted looping video that only plays while on screen. */
export function LoopVideo({ src, className, label }: { src: string; className?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => {})
        else video.pause()
      },
      { rootMargin: '200px' },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      src={src}
      className={className}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
    />
  )
}
