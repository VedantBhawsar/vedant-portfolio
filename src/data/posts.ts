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
  /** Published and in the sitemap, but left off the homepage and /d. */
  unlisted?: boolean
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

  // Search-only guides. See `unlisted` above.
  {
    slug: 'hire-freelance-developer-india-remotely',
    title: 'Hire a Freelance Developer in India: A Remote Guide',
    description: 'Hiring a freelance developer in India from abroad? See time zone overlap by city, typical rates, code ownership, payments and when to hire locally.',
    section: 'Hiring',
    keywords: ['hire freelance developer India', 'hire remote developer India', 'freelance developer India'],
    published: '2026-12-08',
    unlisted: true,
  },
  {
    slug: 'hire-freelance-nodejs-developer',
    title: 'Hire a Freelance Node.js Developer: 6 Questions to Ask',
    description: 'When you need a freelance Node.js developer, six questions that reveal backend experience, which versions are supported, and a good first milestone.',
    section: 'Hiring',
    keywords: ['hire freelance Node.js developer', 'freelance backend developer', 'freelance NestJS developer'],
    published: '2026-12-08',
    unlisted: true,
  },
  {
    slug: 'take-over-unfinished-web-project',
    title: 'Developer Left Your Web Project Unfinished? What to Do',
    description: 'What to do when a developer leaves your website or app unfinished: secure your accounts, get a short audit, and decide whether to repair or rebuild.',
    section: 'Planning',
    keywords: ['developer left project unfinished', 'take over web project', 'website rescue developer'],
    published: '2026-12-08',
    unlisted: true,
  },
  {
    slug: 'spreadsheet-to-web-app',
    title: 'Turn a Spreadsheet Into a Web App: When and How',
    description: 'How to tell when a spreadsheet should become a web app, the cheaper options to try first, what to build in version one, and how to move your data.',
    section: 'Planning',
    keywords: ['spreadsheet to web app', 'convert Excel to web app', 'custom web app developer'],
    published: '2026-12-08',
    unlisted: true,
  },
  {
    slug: 'how-long-does-it-take-to-build-a-web-app',
    title: 'How Long Does It Take to Build a Web App?',
    description: 'How long a website or web app takes with a freelance developer, why 120 hours is not three weeks, what causes delays, and how to plan for a deadline.',
    section: 'Planning',
    keywords: ['how long does it take to build a web app', 'web development timeline', 'how long to build a website'],
    published: '2026-12-08',
    unlisted: true,
  },
  {
    slug: 'razorpay-integration-checklist',
    title: 'Razorpay Integration Checklist for Websites',
    description: 'A Razorpay integration checklist: fees, server-side orders, signature checks, capture, webhooks, and the tests that stop paid orders going missing.',
    section: 'Building',
    keywords: ['Razorpay integration', 'Razorpay integration developer', 'payment gateway integration India'],
    published: '2026-12-08',
    unlisted: true,
  },
]

/** Posts shown on the homepage and /d. */
export const listedPosts = posts.filter((p) => !p.unlisted)
