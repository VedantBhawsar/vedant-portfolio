// One entry per post. The body lives in src/content/blog/<slug>.md.
export type Post = {
  slug: string
  title: string
  /** Shown in search results. Aim for 120-160 characters. */
  description: string
  section: string
  keywords: string[]
  published: string
  /** Set only when the content really changes. */
  updated?: string
}

export const blogPath = '/d'

// Most important first: the homepage shows the first four.
export const posts: Post[] = [
  {
    slug: 'hire-freelance-full-stack-developer',
    title: 'How to Hire a Freelance Full Stack Developer',
    description: 'A step-by-step way to hire a freelance full stack developer: what to check, questions to ask, red flags, and why to start with a small paid task.',
    section: 'Hiring',
    keywords: ['hire freelance full stack developer', 'freelance full stack developer', 'freelance web developer'],
    published: '2026-12-08',
  },
  {
    slug: 'freelance-web-developer-cost-india',
    title: 'Freelance Web Developer Cost in India (2026)',
    description: 'What a freelance web developer costs in India in 2026, with published price ranges, hourly rates, hidden costs and a worked budget example.',
    section: 'Cost',
    keywords: ['freelance web developer cost India', 'website development cost India', 'freelance developer hourly rate India'],
    published: '2026-12-08',
  },
  {
    slug: 'hire-freelance-nextjs-developer',
    title: 'Hiring a Freelance Next.js Developer: Rates and Questions',
    description: 'When Next.js is the right choice, what freelance Next.js developers charge in 2026, and seven questions that reveal real production experience.',
    section: 'Hiring',
    keywords: ['freelance Next.js developer', 'hire Next.js developer', 'Next.js developer hourly rate'],
    published: '2026-12-08',
  },
  {
    slug: 'saas-mvp-freelance-developer',
    title: 'How to Build a SaaS MVP With a Freelance Developer',
    description: 'How to scope a SaaS MVP with a freelance developer: find the one path that matters, build it in slices, and know which corners not to cut.',
    section: 'Planning',
    keywords: ['SaaS MVP freelance developer', 'MVP development', 'build SaaS MVP'],
    published: '2026-12-08',
  },
  {
    slug: 'freelancer-vs-agency-vs-in-house',
    title: 'Freelancer vs Agency vs In-House Developer',
    description: 'Freelancer, agency or in-house developer? Compare cost, speed and risk, and use four questions to choose the right option for your project.',
    section: 'Hiring',
    keywords: ['freelancer vs agency', 'freelance developer vs agency', 'in-house vs freelance developer'],
    published: '2026-12-08',
  },
  {
    slug: 'fixed-price-vs-hourly-web-development',
    title: 'Fixed Price vs Hourly Web Development',
    description: 'Fixed price or hourly for web development? See who carries the risk in each, and why small fixed milestones suit most first projects.',
    section: 'Cost',
    keywords: ['fixed price vs hourly web development', 'freelance developer pricing', 'milestone payments'],
    published: '2026-12-08',
  },
  {
    slug: 'website-project-brief-template',
    title: 'Website Project Brief Template (With Example)',
    description: 'A one-page website project brief template you can copy, with a filled-in example and tips for getting quotes you can compare.',
    section: 'Planning',
    keywords: ['website project brief template', 'web development brief', 'website brief example'],
    published: '2026-12-08',
  },
  {
    slug: 'freelance-web-development-contract',
    title: 'Freelance Web Development Contract Checklist',
    description: 'Nine things a freelance web development contract should cover, including who owns the code under Indian copyright law and fair payment terms.',
    section: 'Contracts',
    keywords: ['freelance web development contract', 'who owns code freelancer India', 'web developer contract checklist'],
    published: '2026-12-08',
  },
  {
    slug: 'website-handover-checklist',
    title: 'Website Handover Checklist for Clients',
    description: 'Check these accounts, documents and tests before you pay a web developer\'s final invoice, so you stay in control of your own website.',
    section: 'Contracts',
    keywords: ['website handover checklist', 'website ownership', 'web developer handover'],
    published: '2026-12-08',
  },
  {
    slug: 'photographer-website-checklist',
    title: 'Photographer Website Checklist: Pages, Photos, Pricing',
    description: 'What a photographer\'s website needs to win enquiries: the right pages, fewer photos, fast-loading images, starting prices and a short form.',
    section: 'Building',
    keywords: ['photographer website', 'photography portfolio website', 'photography website developer'],
    published: '2026-12-08',
  },
  {
    slug: 'stripe-webhook-integration-checklist',
    title: 'Stripe Webhook Integration Checklist',
    description: 'Five things a reliable Stripe webhook integration needs, with code for signature checks and duplicates, plus questions to ask your developer.',
    section: 'Building',
    keywords: ['Stripe webhook integration', 'Stripe developer freelance', 'Stripe webhook signature verification'],
    published: '2026-12-08',
  },
  {
    slug: 'ai-chatbot-for-business-documents',
    title: 'AI Chatbot for Business Documents: What to Know First',
    description: 'How an AI chatbot answers questions from your own documents, what drives the cost, how to test it, and one database limit to plan for.',
    section: 'Building',
    keywords: ['AI chatbot for business documents', 'RAG chatbot development', 'freelance AI developer'],
    published: '2026-12-08',
  },
]
