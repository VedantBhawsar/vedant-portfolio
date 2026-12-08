import '../fonts'
import '../index.css'

// Blog pages are static HTML. The theme toggle and the contents highlight are
// their only scripts.
document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
  const dark = document.documentElement.classList.toggle('dark')
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  } catch {
    // Storage can be blocked; the toggle still works for this visit.
  }
})

// Mark the section being read in "On this page".
const toc = document.querySelector<HTMLElement>('[data-toc]')
if (toc) {
  const entries = [...toc.querySelectorAll<HTMLAnchorElement>('a')].flatMap((link) => {
    const heading = document.getElementById(link.hash.slice(1))
    return heading ? [{ link, heading }] : []
  })
  let current: HTMLAnchorElement | undefined
  let queued = false

  const update = () => {
    queued = false
    // A section becomes current once its heading passes the upper third of the screen.
    const line = innerHeight / 3
    const next = entries.findLast(({ heading }) => heading.getBoundingClientRect().top <= line)?.link
    if (next === current) return
    current?.removeAttribute('aria-current')
    next?.setAttribute('aria-current', 'location')
    current = next
    // Keep the marked link visible when the list itself scrolls on short screens.
    if (next && toc.scrollHeight > toc.clientHeight) {
      toc.scrollTop = next.offsetTop - toc.clientHeight / 2
    }
  }
  const queue = () => {
    if (queued) return
    queued = true
    requestAnimationFrame(update)
  }

  addEventListener('scroll', queue, { passive: true })
  addEventListener('resize', queue)
  update()
}
