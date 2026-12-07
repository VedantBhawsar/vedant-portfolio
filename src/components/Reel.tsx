import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  type AnimationPlaybackControls,
} from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { reel } from '../data/content'
import { useIstClock } from '../lib/clock'
import { Arrow, EASE } from './primitives'

const SLIDE_SECONDS = 6

/** Cycles through captures of the live projects, with an index to jump between them. */
export function Reel() {
  const time = useIstClock()
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [previous, setPrevious] = useState<number | null>(null)
  const [paused, setPaused] = useState(false)
  const [held, setHeld] = useState(false)

  const root = useRef<HTMLDivElement>(null)
  const inView = useInView(root, { margin: '-10% 0px' })
  const progress = useMotionValue(0)
  const timer = useRef<AnimationPlaybackControls | null>(null)

  const show = (next: number) => {
    if (next === index) return
    setPrevious(index)
    setIndex(next)
  }

  useEffect(() => {
    reel.forEach((slide) => {
      new Image().src = slide.image
    })
  }, [])

  // One timer per slide. It also drives the progress line in the index.
  useEffect(() => {
    progress.set(0)
    if (reduced) return
    const controls = animate(progress, 1, {
      duration: SLIDE_SECONDS,
      ease: 'linear',
      onComplete: () => {
        setPrevious(index)
        setIndex((index + 1) % reel.length)
      },
    })
    timer.current = controls
    return () => controls.stop()
  }, [index, reduced, progress])

  useEffect(() => {
    if (paused || held || !inView) timer.current?.pause()
    else timer.current?.play()
  }, [paused, held, inView, index])

  const current = reel[index]
  const entering = reduced || previous === null ? false : { clipPath: 'inset(100% 0 0 0)', scale: 1.05 }

  return (
    <div
      ref={root}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setHeld(true)}
      onBlur={() => setHeld(false)}
      className="mx-auto max-w-[1560px] px-4 pb-10 md:px-8 md:pb-14"
    >
      <div className="flex items-center justify-between gap-6 border-t border-rule pt-3 pb-5">
        <p className="label">Fig. 00 — Recent Work</p>
        <div className="flex items-center gap-5">
          <p className="label tabular">{time} IST</p>
          {!reduced && (
            <button
              type="button"
              onClick={() => setPaused((v) => !v)}
              className="label -my-3 min-h-11 min-w-11 cursor-pointer text-ink! hover:text-accent!"
            >
              {paused ? 'Play' : 'Pause'}
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-x-6 gap-y-5">
        <div className="relative col-span-12 aspect-[16/10] overflow-hidden bg-paper-2 after:pointer-events-none after:absolute after:inset-0 after:ring-1 after:ring-rule after:ring-inset md:order-2 md:col-span-9">
          {previous !== null && (
            <img
              key={`previous-${previous}`}
              src={reel[previous].image}
              alt=""
              className="absolute inset-0 size-full object-cover object-top"
            />
          )}
          <a
            href={current.live}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${current.title}, live site`}
            className="absolute inset-0 block overflow-hidden"
          >
            <motion.img
              key={index}
              src={current.image}
              alt={current.alt}
              fetchPriority={index === 0 ? 'high' : undefined}
              initial={entering}
              animate={{ clipPath: 'inset(0% 0 0 0)', scale: 1 }}
              transition={{ duration: 1.1, ease: EASE }}
              className="absolute inset-0 size-full object-cover object-top"
            />
          </a>
        </div>

        <div className="col-span-12 flex flex-col justify-between gap-5 md:order-1 md:col-span-3">
          <ol className="border-b border-rule">
            {reel.map((slide, i) => {
              const active = i === index
              return (
                <li key={slide.title} className="relative border-t border-rule">
                  <button
                    type="button"
                    onClick={() => show(i)}
                    aria-current={active ? 'true' : undefined}
                    className={`group flex min-h-11 w-full cursor-pointer items-baseline gap-3 py-3 text-left transition-colors md:py-4 ${
                      active ? 'text-ink' : 'text-muted hover:text-ink'
                    }`}
                  >
                    <span className="label tabular" aria-hidden>
                      0{i + 1}
                    </span>
                    <span>
                      <span className="block font-serif text-[clamp(1.6rem,2.1vw,2.25rem)] leading-[1.08]">
                        {slide.title}
                      </span>
                      <span className="mt-1 hidden font-mono text-[0.6875rem] leading-relaxed text-muted md:block">
                        {slide.stack.slice(0, 3).join(' · ')}
                      </span>
                    </span>
                  </button>
                  {active && (
                    <motion.span
                      aria-hidden
                      style={{ scaleX: progress }}
                      className="absolute inset-x-0 -bottom-px h-px origin-left bg-accent"
                    />
                  )}
                </li>
              )
            })}
          </ol>

          <a
            href={current.live}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium"
          >
            Open {current.title} <Arrow className="text-accent" />
          </a>
        </div>
      </div>
    </div>
  )
}
