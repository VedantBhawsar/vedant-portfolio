import Lenis from 'lenis'
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'

const LenisContext = createContext<Lenis | null>(null)

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const instance = new Lenis({ autoRaf: true, lerp: 0.11 })
    setLenis(instance)
    return () => {
      instance.destroy()
      setLenis(null)
    }
  }, [])

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
}

/** Scrolls to an in-page anchor, through Lenis when it is running. */
export function useScrollTo() {
  const lenis = useContext(LenisContext)
  return useCallback(
    (href: string) => {
      const target = href === '#top' ? document.body : document.querySelector<HTMLElement>(href)
      if (!target) return
      if (lenis) lenis.scrollTo(target, { offset: -72, duration: 1.3 })
      else target.scrollIntoView()
    },
    [lenis],
  )
}
