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

// The enquiry form on /hire opens the visitor's email app with their answers.
const enquiry = document.querySelector<HTMLFormElement>('form[data-enquiry]')
enquiry?.addEventListener('submit', (event) => {
  event.preventDefault()
  const data = new FormData(enquiry)
  const value = (key: string) => String(data.get(key) ?? '').trim() || '-'
  const subject = `Project enquiry: ${value('type') === '-' ? 'new project' : value('type')}`
  const body = [
    `Name: ${value('name')}`,
    `Company or project: ${value('company')}`,
    `What I need: ${value('type')}`,
    `Budget: ${value('budget')}`,
    `Deadline: ${value('deadline')}`,
    '',
    value('details'),
  ].join('\n')
  location.href = `mailto:${enquiry.dataset.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
})

// Fade sections up as they scroll into view. See [data-reveal] in index.css.
const revealed = document.querySelectorAll<HTMLElement>('[data-reveal]')
;(window as Window & { __revealReady?: boolean }).__revealReady = true
if (revealed.length) {
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-in')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    revealed.forEach((el) => observer.observe(el))
  } else {
    revealed.forEach((el) => el.classList.add('is-in'))
  }
}
