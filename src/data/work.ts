// Case studies under /work/:slug. Each one needs a matching project in
// content.ts (by title) and a body in src/content/work/<slug>.md.
// Facts come from the project's public repository: keep them in step with it.

export const workPath = '/work'

export type CaseStudy = {
  slug: string
  /** Must match a project title in content.ts. */
  project: string
  /** The page's H1 and <title>. Name the project and what it does. */
  title: string
  /** Meta description, under 160 characters. */
  description: string
  kind: string
  role: string
  /** When it was built. Leave out if unknown. */
  built?: string
  /** Three short facts shown above the write-up. */
  facts: [value: string, label: string][]
  published: string
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'dorayme',
    project: 'Dorayme',
    title: 'Dorayme: A Healthcare Platform for Doctors, Patients and Admins',
    description:
      'How I built Dorayme, an integrative healthcare platform with a doctor portal for care plans, a patient app with subscriptions, and an admin console.',
    kind: 'Client project · Healthcare',
    role: 'Full stack developer',
    facts: [
      ['3 apps', 'for doctors, patients and admins'],
      ['3 therapies', 'meditation, sound healing and yoga in care plans'],
      ['Stripe', 'subscription checkout for patients'],
    ],
    published: '2026-12-09',
  },
  {
    slug: 'clipflow',
    project: 'ClipFlow',
    title: 'ClipFlow: A YouTube Publishing Pipeline with AI Chapters',
    description:
      'How I built ClipFlow, a SaaS that turns one video upload into transcripts, AI chapters, thumbnails and a scheduled YouTube publish, using BullMQ and FFmpeg.',
    kind: 'SaaS · Video',
    role: 'Solo: product, design, frontend, backend',
    built: 'Jun – Aug 2026',
    facts: [
      ['1 upload', 'replaces five manual publishing steps'],
      ['6 jobs', 'in the background pipeline'],
      ['0 GB', 'of video passing through the API server'],
    ],
    published: '2026-12-09',
  },
  {
    slug: 'hookscope',
    project: 'HookScope',
    title: 'HookScope: A Webhook Monitoring Platform for Stripe and GitHub',
    description:
      'How I built HookScope, a multi-tenant platform that verifies, archives, retries and replays webhooks so a paid order never silently goes missing.',
    kind: 'SaaS · Developer tools',
    role: 'Solo: product, design, frontend, backend',
    built: 'Apr – Sep 2026',
    facts: [
      ['3 apps', 'so dashboard traffic never slows intake'],
      ['5 retries', 'with a log entry for every attempt'],
      ['1 secret', 'per endpoint, not one shared key'],
    ],
    published: '2026-12-09',
  },
  {
    slug: 'sniplink',
    project: 'Sniplink',
    title: 'Sniplink: A URL Shortener SaaS with Analytics and Billing',
    description:
      'How I built Sniplink, a link shortener with click analytics, Stripe subscriptions and a Redis cache that answers a redirect in about 0.2 ms.',
    kind: 'SaaS · Analytics',
    role: 'Solo: product, design, frontend, backend',
    built: 'Mar – May 2026',
    facts: [
      ['~0.2 ms', 'to look up a cached short link'],
      ['50 clicks', 'written per batch, off the redirect path'],
      ['2 caches', 'so a Redis outage never breaks a link'],
    ],
    published: '2026-12-09',
  },
  {
    slug: 'docsense',
    project: 'DocSense',
    title: 'DocSense: An AI Chat App That Answers from Your PDFs',
    description:
      'How I built DocSense, a RAG app that turns uploaded PDFs into searchable chunks and answers questions from them, with live upload progress.',
    kind: 'SaaS · AI',
    role: 'Solo: product, design, frontend, backend',
    built: 'May – Jun 2026',
    facts: [
      ['800 tokens', 'per chunk, with 120 overlapping'],
      ['Top 5', 'passages sent to the model per question'],
      ['1 database', 'for users, documents and vectors'],
    ],
    published: '2026-12-09',
  },
]
