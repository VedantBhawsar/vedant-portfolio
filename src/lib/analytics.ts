// Google Analytics 4. Paste your measurement ID (Admin → Data streams → Web,
// starts with "G-") below. With no ID, or in the dev server, nothing loads.
//
// GA's own "enhanced measurement" (on by default) already records page views,
// scrolling, outbound links and file downloads. The events below add the
// actions that matter for enquiries.
export const GA_ID = ''

type Gtag = (...args: unknown[]) => void
declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: Gtag
  }
}

export function initAnalytics() {
  if (!GA_ID || import.meta.env.DEV || window.gtag) return
  window.dataLayer = window.dataLayer ?? []
  window.gtag = function gtag() {
    // gtag.js expects the arguments object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID)

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.append(script)

  // Anyone clicking an email or call-booking link anywhere on the site.
  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest?.('a[href^="mailto:"], a[href*="cal.com/"]')
    if (!link) return
    const method = link.getAttribute('href')!.startsWith('mailto:') ? 'email' : 'book_call'
    track('contact_click', { method, link_location: location.pathname })
  })
}

/** Records a GA4 event. Does nothing when analytics is off. */
export function track(name: string, params: Record<string, string | number | boolean> = {}) {
  window.gtag?.('event', name, params)
}
