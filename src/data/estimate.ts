// Hour ranges for the cost calculator at /cost-calculator. These are planning
// ranges, in line with the examples in the cost and timeline guides. Change
// them here and the page, its price table and the live estimate all follow.

export const estimatePath = '/cost-calculator'
export const rate = { INR: 1500, USD: 20 } as const
export type Currency = keyof typeof rate

/** Focused hours a week on one client, as in the timeline guide. */
export const hoursPerWeek = 25

export type Item = { id: string; label: string; detail: string; hours: [number, number] }

export const bases: Item[] = [
  { id: 'site', label: 'Business website', detail: 'Up to five pages, mobile-ready, contact details and basic SEO.', hours: [20, 30] },
  { id: 'app', label: 'Web app or SaaS MVP', detail: 'Project setup, sign-up and login, one main screen, and deployment.', hours: [30, 45] },
  { id: 'store', label: 'Custom online store', detail: 'Product pages, cart, checkout and order emails.', hours: [45, 70] },
]

export const features: Item[] = [
  { id: 'pages', label: 'Up to 10 more pages', detail: 'Service, location or product pages beyond the first five.', hours: [10, 20] },
  { id: 'cms', label: 'Blog or editable content', detail: 'You edit text and images yourself, without a developer.', hours: [10, 20] },
  { id: 'form', label: 'Contact or enquiry form', detail: 'With email alerts and spam protection.', hours: [6, 10] },
  { id: 'roles', label: 'User roles', detail: 'For example admin, staff and customer, each seeing different things.', hours: [15, 25] },
  { id: 'payments', label: 'One-time payments', detail: 'Razorpay or Stripe checkout, with webhooks so no paid order goes missing.', hours: [12, 20] },
  { id: 'subscriptions', label: 'Subscriptions and plans', detail: 'Monthly or yearly plans, upgrades, failed payments and invoices.', hours: [20, 35] },
  { id: 'admin', label: 'Admin panel', detail: 'Lists, search and edit screens to manage your data.', hours: [15, 30] },
  { id: 'reports', label: 'Dashboard and reports', detail: 'Charts, totals and CSV exports.', hours: [15, 30] },
  { id: 'booking', label: 'Bookings and calendar', detail: 'Available slots, reminders, cancellations and rescheduling.', hours: [20, 35] },
  { id: 'uploads', label: 'File uploads', detail: 'Images or PDFs, stored safely and resized where needed.', hours: [8, 15] },
  { id: 'notify', label: 'Email or WhatsApp notifications', detail: 'Automatic messages when something happens.', hours: [8, 15] },
  { id: 'search', label: 'Search and filters', detail: 'Find records or products by keyword, category or date.', hours: [8, 15] },
  { id: 'ai', label: 'AI chat over your documents', detail: 'Answers questions from your own PDFs and pages.', hours: [30, 50] },
  { id: 'integration', label: 'Connect another service', detail: 'A CRM, accounting tool, shipping partner or other API.', hours: [10, 20] },
  { id: 'languages', label: 'More than one language', detail: 'For example English and Hindi, with a switcher.', hours: [10, 20] },
]

export const designs: Item[] = [
  { id: 'have', label: 'I have designs', detail: 'Figma files or a clear reference to follow.', hours: [0, 0] },
  { id: 'make', label: 'Design it for me', detail: 'A simple, consistent design before building.', hours: [15, 30] },
]

/** Testing, fixes and launch, as a share of the build. */
export const launchShare = 0.12

const round5 = (n: number) => Math.round(n / 5) * 5

export function estimate(base: string, picked: string[], design: string) {
  const items = [
    ...bases.filter((b) => b.id === base),
    ...features.filter((f) => picked.includes(f.id)),
    ...designs.filter((d) => d.id === design && d.hours[1] > 0),
  ]
  const build: [number, number] = [0, 1].map((i) => items.reduce((sum, item) => sum + item.hours[i], 0)) as [number, number]
  const launch: [number, number] = [Math.max(4, Math.round(build[0] * launchShare)), Math.max(6, Math.round(build[1] * launchShare))]
  const hours: [number, number] = [round5(build[0] + launch[0]), round5(build[1] + launch[1])]
  return { items, launch, hours }
}

export function money(hours: number, currency: Currency) {
  const amount = hours * rate[currency]
  return currency === 'INR' ? `₹${amount.toLocaleString('en-IN')}` : `$${amount.toLocaleString('en-US')}`
}

export const weeks = (hours: number) => Math.max(1, Math.ceil(hours / hoursPerWeek))

export function weekRange([low, high]: [number, number]) {
  const [a, b] = [weeks(low), weeks(high)]
  return a === b ? `${a} week${a === 1 ? '' : 's'}` : `${a}–${b} weeks`
}
