import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { nav, site } from '../data/content'
import { useScrollTo } from '../lib/smooth'
import { useTheme } from '../lib/theme'
import { Arrow, EASE, MaybeLink } from './primitives'

function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const ref = useRef<HTMLButtonElement>(null)
  const dark = theme === 'dark'
  return (
    <button
      ref={ref}
      type="button"
      onClick={() => ref.current && toggle(ref.current)}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="grid size-11 cursor-pointer place-items-center rounded-full text-ink transition-colors hover:bg-paper-2"
    >
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden>
        <circle cx="10" cy="10" r="7.25" fill="none" stroke="currentColor" strokeWidth="1.3" />
        <path d={dark ? 'M10 2.75a7.25 7.25 0 0 1 0 14.5z' : 'M10 2.75a7.25 7.25 0 0 0 0 14.5z'} fill="currentColor" />
      </svg>
    </button>
  )
}

export function Nav() {
  const go = useScrollTo()
  const { scrollY, scrollYProgress } = useScroll()
  const [stuck, setStuck] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => setStuck(y > 24))

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const jump = (href: string) => (e: React.MouseEvent) => {
    // Links to other pages, such as /hire, navigate normally.
    if (!href.startsWith('#')) return
    e.preventDefault()
    setOpen(false)
    go(href)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
          stuck || open ? 'border-rule bg-paper/85 backdrop-blur-md' : 'border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1560px] items-center justify-between px-4 md:px-8">
          <a href="#top" onClick={jump('#top')} className="font-serif text-[1.4rem] leading-none">
            {site.name}
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} onClick={jump(item.href)} className="link-underline text-sm text-ink-2 hover:text-ink">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <MaybeLink
              href={site.resume}
              className="ml-2 hidden items-center gap-1.5 border border-rule-strong px-3.5 py-2 text-sm lg:inline-flex"
            >
              View Resume <Arrow />
            </MaybeLink>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="label h-11 cursor-pointer px-2 text-ink! lg:hidden"
            >
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
        <motion.div
          className="absolute inset-x-0 -bottom-px h-px origin-left bg-accent"
          style={{ scaleX: scrollYProgress }}
          aria-hidden
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            data-lenis-prevent
            className="fixed inset-0 z-40 flex flex-col justify-between bg-paper px-4 pt-24 pb-8 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav aria-label="Mobile">
              {nav.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={jump(item.href)}
                  className="flex items-baseline justify-between border-b border-rule py-4 font-serif text-5xl"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.04 * i, ease: EASE }}
                >
                  {item.label}
                  <span className="label tabular">0{i + 1}</span>
                </motion.a>
              ))}
            </nav>
            <MaybeLink href={site.resume} className="inline-flex items-center gap-1.5 text-sm">
              View Resume <Arrow />
            </MaybeLink>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
