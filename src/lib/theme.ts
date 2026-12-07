import { useCallback, useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'

export type Theme = 'light' | 'dark'

const listeners = new Set<() => void>()

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

const current = (): Theme =>
  document.documentElement.classList.contains('dark') ? 'dark' : 'light'

// The prerendered HTML can't know the visitor's theme, so it always uses light.
const serverTheme = (): Theme => 'light'

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, current, serverTheme)

  const toggle = useCallback((origin: HTMLElement) => {
    const next: Theme = current() === 'dark' ? 'light' : 'dark'

    const apply = () => {
      document.documentElement.classList.toggle('dark', next === 'dark')
      flushSync(() => listeners.forEach((listener) => listener()))
      try {
        localStorage.setItem('theme', next)
      } catch {
        // Storage can be blocked; the toggle still works for this visit.
      }
    }

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || reduced) {
      apply()
      return
    }

    const rect = origin.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))

    document.startViewTransition(apply).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'cubic-bezier(0.25, 1, 0.5, 1)', pseudoElement: '::view-transition-new(root)' },
      )
    })
  }, [])

  return { theme, toggle }
}
