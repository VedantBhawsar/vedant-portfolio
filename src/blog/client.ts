import '../fonts'
import '../index.css'
import { estimate, money, weekRange, type Currency } from '../data/estimate'
import { initAnalytics, track } from '../lib/analytics'

initAnalytics()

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
  track('generate_lead', { form: 'enquiry', project_type: value('type'), from_calculator: Boolean(fromCalculator) })
  location.href = `mailto:${enquiry.dataset.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
})

// Fill the enquiry form from the cost calculator, if the visitor came from it.
const savedKey = 'estimate'
let fromCalculator: string | null = null
try {
  fromCalculator = sessionStorage.getItem(savedKey)
} catch {
  // Storage can be blocked; the form still works, just empty.
}
if (enquiry && fromCalculator) {
  const saved = JSON.parse(fromCalculator) as { budget: string; details: string }
  const budget = enquiry.elements.namedItem('budget') as HTMLInputElement
  const details = enquiry.elements.namedItem('details') as HTMLTextAreaElement
  if (!budget.value) budget.value = saved.budget
  if (!details.value) details.value = `${saved.details}\n\n`
}

// The cost calculator on /cost-calculator.
const calculator = document.querySelector<HTMLFormElement>('form[data-estimate]')
if (calculator) {
  const out = (name: string) => document.querySelector<HTMLElement>(`[data-out="${name}"]`)!
  const span = ([low, high]: [number, number]) => (low === high ? `${low}` : `${low}–${high}`)
  let used = false

  const read = () => {
    const data = new FormData(calculator)
    const base = String(data.get('base') ?? 'app')
    const picked = data.getAll('feature').map(String)
    const design = String(data.get('design') ?? 'have')
    const currency = String(data.get('currency') ?? 'INR') as Currency
    return { base, picked, design, currency, result: estimate(base, picked, design) }
  }

  const render = () => {
    const { currency, result } = read()
    const [low, high] = result.hours
    const price = `${money(low, currency)}–${money(high, currency)}`
    out('price').textContent = price
    out('bar-price').textContent = price
    out('hours').textContent = span(result.hours)
    out('weeks').textContent = weekRange(result.hours)
    const rows = [...result.items.map((i) => [i.label, i.hours] as const), ['Testing and launch', result.launch] as const]
    out('items').replaceChildren(
      ...rows.map(([label, hours]) => {
        const li = document.createElement('li')
        li.className = 'flex justify-between gap-4'
        const name = document.createElement('span')
        name.textContent = label
        const value = document.createElement('span')
        value.className = 'tabular'
        value.textContent = `${span(hours as [number, number])} h`
        li.append(name, value)
        return li
      }),
    )
    return { price, rows }
  }

  calculator.addEventListener('change', () => {
    render()
    if (!used) {
      used = true
      track('calculator_used')
    }
  })

  calculator.querySelector('[data-send]')?.addEventListener('click', () => {
    const { currency, picked, result } = read()
    const { price, rows } = render()
    const details = [
      `From the cost calculator: ${price} (${span(result.hours)} hours, ${currency}).`,
      ...rows.map(([label, hours]) => `- ${label}: ${span(hours as [number, number])} h`),
    ].join('\n')
    try {
      sessionStorage.setItem(savedKey, JSON.stringify({ budget: price, details }))
    } catch {
      // Without storage the visitor still reaches the form, just empty.
    }
    track('generate_lead', { form: 'calculator', currency, hours_low: result.hours[0], hours_high: result.hours[1], features: picked.length })
    location.href = '/hire#enquiry'
  })

  // Browsers restore ticked boxes on back and forward, so match the numbers to them.
  render()
}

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
