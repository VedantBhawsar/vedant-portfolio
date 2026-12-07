// All site copy and links live here. Swap the stock media for your own
// screenshots when you have them.
// A link left as '#' renders as plain text, so there are never dead links.

const unsplash = (id: string, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`

export const site = {
  name: 'Vedant Bhavsar',
  role: 'Full Stack Engineer',
  location: 'Bengaluru, India',
  email: 'vedxntbhavsar@gmail.com',
  resume: 'https://drive.google.com/file/d/1uZ2Yj19byjA6XJsaXhyOg-tX-khFGHfZ/view?usp=sharing',
  socials: [
    { label: 'GitHub', href: 'https://github.com/VedantBhawsar' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/vedantbhawsar' },
    { label: 'X', href: 'https://x.com/VedantBhawsar8' },
  ],
  stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Redis', 'AWS'],
  media: {
    portrait: 'https://avatars.githubusercontent.com/u/97240349?v=4',
    // Pexels free-licence clips. Replace with your own if you like.
    heroVideo: 'https://videos.pexels.com/video-files/4779866/4779866-hd_1920_1080_30fps.mp4',
    contactVideo: 'https://videos.pexels.com/video-files/1918465/1918465-hd_1280_720_24fps.mp4',
  },
}

export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Writing', href: '#writing' },
  { label: 'Contact', href: '#contact' },
]

export const about = {
  lede: 'Full Stack Engineer focused on scalable SaaS systems, AI integrations, and event-driven backend architecture.',
  body: [
    'Specialized in Next.js, NestJS, TypeScript, and PostgreSQL — with hands-on experience in event-driven architecture (BullMQ / Redis), AWS (S3, EC2), and monorepo systems.',
    'Currently building features across a loan operating system at 8byte, and shipping open-source tools that I use to learn out loud.',
  ],
  facts: [
    { k: 'Based in', v: 'Bengaluru, IN' },
    { k: 'Currently', v: '8byte' },
    { k: 'Status', v: 'Available for select engagements' },
    { k: 'Timezone', v: 'IST · UTC+5:30' },
  ],
}

export type Project = {
  title: string
  summary: string
  stack: string[]
  live?: string
  github?: string
  image: string
  alt: string
  /** True for a real capture of the site; shown in full color. */
  screenshot?: boolean
}

export const projects: Project[] = [
  {
    title: 'Keepsake',
    summary:
      'A warm, print-inspired photographer portfolio — editorial serif typography, archival hairline layout, and a disciplined paper-and-ink aesthetic. Built as a single-page Vite + React experience with smooth scroll and a fully custom design system.',
    stack: ['React 18', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Lenis'],
    live: 'https://photographers-portfolio-nine.vercel.app/',
    image: '/projects/photographers.jpg',
    alt: 'Photography studio homepage with the headline Stories Worth Remembering beside a wedding photo',
    screenshot: true,
  },
  {
    title: 'Saffron Studio',
    summary:
      'Photography studio website for weddings, maternity, newborn and family shoots — a full-bleed cinematic hero, eleven service categories with their own pages, a portfolio filterable by occasion, and package and booking sections that lead to an enquiry.',
    stack: ['Next.js', 'React', 'CSS'],
    live: 'https://saffron-studio.vercel.app/',
    image: '/projects/saffron.jpg',
    alt: 'Saffron Studio homepage with the headline Every chapter, beautifully told over a wedding under a floral mandap',
    screenshot: true,
  },
  {
    title: 'Dorayme',
    summary:
      'Integrative healthcare platform built as three apps: a doctor portal for patient management, care plans with assigned meditation, sound healing and yoga therapies, clinical notes and progress tracking; a parent app with onboarding, subscription checkout and a guided audio/video library; and an admin console for doctor approvals and content resources.',
    stack: ['Next.js 15', 'React 19', 'TanStack Query', 'Stripe', 'shadcn/ui'],
    live: 'https://dorayme.in/',
    image: unsplash('1544367567-0f2fcb009e0b'),
    alt: 'A person holding a yoga pose against a sunset sky',
  },
  {
    title: 'ClipFlow',
    summary:
      'Publishing console for YouTube creators: upload a finished video once and ClipFlow handles the rest — direct-to-S3 presigned uploads, an FFmpeg worker for audio and frame extraction, resumable YouTube Data API publishing, and live job progress over SSE.',
    stack: ['Next.js', 'BullMQ', 'Redis', 'PostgreSQL', 'Prisma', 'FFmpeg', 'Turborepo'],
    live: 'https://clip-flow-web-five.vercel.app/',
    github: 'https://github.com/VedantBhawsar/clipflow',
    image: '/projects/clipflow.jpg',
    alt: 'ClipFlow homepage with a publishing card showing video chapters and a schedule',
    screenshot: true,
  },
  {
    title: 'HookScope',
    summary:
      'Webhook observability platform for Stripe & GitHub with HMAC signature verification, a real-time event inspector, live failure alerts, and a high-throughput Redis queue ingestion pipeline backed by LocalStack S3.',
    stack: ['Next.js', 'Express', 'Fastify', 'Redis', 'PostgreSQL', 'Docker'],
    live: 'https://hookscope.vedxnt.com/',
    github: 'https://github.com/VedantBhawsar/HookScope',
    image: '/projects/hookscope.jpg',
    alt: 'HookScope homepage with a manifest of webhook deliveries and their status codes',
    screenshot: true,
  },
  {
    title: 'Sniplink',
    summary:
      'Full-stack URL shortener SaaS with click analytics, geo/device tracking, subscription billing, and a Redis + LRU cache redirect pipeline achieving ~0.2ms hot-path lookup latency.',
    stack: ['React 19', 'Express v5', 'Bun', 'PostgreSQL', 'Redis', 'Stripe'],
    live: 'https://sniplink-web.vercel.app/',
    github: 'https://github.com/VedantBhawsar/Sniplink',
    image: '/projects/sniplink.jpg',
    alt: 'Sniplink homepage with the headline Short links, Big insights',
    screenshot: true,
  },
  {
    title: 'DocSense',
    summary:
      'Full-stack RAG platform enabling semantic search over user-uploaded documents — a vector similarity pipeline with sub-100ms retrieval latency and an async ingestion pipeline with BullMQ and Redis.',
    stack: ['Next.js', 'NestJS', 'PostgreSQL', 'pgvector', 'Claude API', 'BullMQ'],
    live: 'https://docsense.vedxnt.com/',
    github: 'https://github.com/VedantBhawsar/DocSense',
    image: unsplash('1586281380349-632531db7ed4'),
    alt: 'Paper documents on a clipboard next to a pen',
  },
]

// Captures of the live sites shown in the hero reel. Each `title` must match a project above.
export const reel = [
  { title: 'Keepsake', image: '/projects/reel/photographers.jpg', alt: 'Photography portfolio gallery titled A Collection of Moments' },
  { title: 'ClipFlow', image: '/projects/reel/clipflow.jpg', alt: 'ClipFlow page explaining that publishing one video is five separate steps' },
  { title: 'HookScope', image: '/projects/reel/hookscope.jpg', alt: 'HookScope page showing the four stages between a webhook being sent and delivered' },
  { title: 'Sniplink', image: '/projects/reel/sniplink.jpg', alt: 'Sniplink homepage with the headline Short links, Big insights' },
].map((slide) => {
  const project = projects.find((p) => p.title === slide.title)!
  return { ...slide, stack: project.stack, live: project.live }
})

export const earlierWork = [
  { title: 'Revolution Fuel & Fitness', note: 'Ongoing', live: 'https://revolutionfuelandfitness.com/' },
  { title: 'Reddit Thread Summarizer', live: 'https://addons.mozilla.org/en-US/firefox/addon/reddit-thread-to-chatgpt' },
  { title: 'Letterflow', live: 'https://letterai.vercel.app/' },
]

export type Job = {
  company: string
  role: string
  where: string
  when: string
  current?: boolean
  points: string[]
}

export const experience: Job[] = [
  {
    company: '8byte',
    role: 'Full Stack Engineer',
    where: 'Bengaluru, Karnataka, India',
    when: 'Oct 2026 — Present',
    current: true,
    points: [
      'Building features across a loan operating system that manages the lending lifecycle, from loan origination and application processing to disbursement and repayment.',
      'Developing borrower and lender-facing workflows, including KYC and document verification, credit assessment, and loan approval flows.',
      'Working on loan servicing modules such as EMI schedules, repayment tracking, and account statements, with a focus on data accuracy and compliance.',
    ],
  },
  {
    company: 'SimuPhish',
    role: 'Full Stack Developer',
    where: 'Remote',
    when: 'Jun 2025 — Oct 2026',
    points: [
      'Built and integrated an AI voice agent platform end-to-end using Next.js and PostgreSQL, including Twilio number management, Retell AI agent configuration, and a custom call orchestration layer via an internal calling API.',
      'Engineered an embeddable chatbot with a knowledge base ingestion pipeline, allowing clients to deploy a trained assistant to their website via a single script tag — handling auth, session state, and KB management.',
      'Led a major product release collaborating with backend, design, and frontend teams — delivered a drag-and-drop customisable analytics dashboard, chat-based conversational training module, PDF report generation, and platform localisation.',
      'Deployed multiple client applications using Docker, Nginx, and Kubernetes, and maintained CI/CD pipelines for automated build and release workflows.',
    ],
  },
  {
    company: 'Real List Pvt. Ltd.',
    role: 'Full Stack Intern',
    where: 'Remote',
    when: 'Jun 2024 — Sept 2024',
    points: [
      'Built core platform features end-to-end — property search with filters, listings management, agent profiles, and a subscription billing system — as part of a 4-person dev team using Next.js, Express.js, and MongoDB.',
      'Designed a property billing and tax calculation engine that auto-generates itemised cost breakdowns for real estate transactions, replacing a fully manual process and cutting invoice preparation from hours to seconds.',
      'Built an analytics dashboard backed by MongoDB aggregation pipelines, surfacing key platform metrics to agents and admins in real time.',
    ],
  },
  {
    company: 'ContractFlo Technologies',
    role: 'Full Stack Developer Intern',
    where: 'Pune, India · Hybrid',
    when: 'Jun 2024 — Oct 2024',
    points: [
      'Developed and maintained responsive web applications using React.js for the frontend and Express.js for the backend.',
      'Optimized application performance and ensured seamless integration between frontend and backend systems.',
      'Worked with MongoDB, Redux, and Docker across the full stack.',
    ],
  },
  {
    company: 'BizzyKa',
    role: 'Frontend Developer Intern',
    where: 'Chandigarh, India · Remote',
    when: 'Jan 2024 — May 2024',
    points: [
      'Developed and optimized an ERP platform using Next.js, improving performance and user experience.',
      'Integrated Express.js backend APIs for seamless data flow across the platform.',
      'Improved page load times through code refactoring and performance best practices using TypeScript and Tailwind CSS.',
    ],
  },
]

export const focus = [
  {
    title: 'Product & Frontend',
    body: 'Responsive, high-fidelity interfaces built with Next.js and React — from marketing sites to complex SaaS dashboards, tuned for performance and pixel-perfect craft.',
  },
  {
    title: 'Backend & Infrastructure',
    body: 'Event-driven APIs and data pipelines with Node, NestJS, and PostgreSQL — queues, Redis, observability, and the boring reliability that keeps products live.',
  },
  {
    title: 'AI Integrations',
    body: 'Production AI features: voice agents, RAG search, embeddings, and LLM-powered workflows wired into real product surfaces with measurable outcomes.',
  },
]

export const toolkit = [
  'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'shadcn/ui', 'Redux',
  'Node.js', 'NestJS', 'Express.js', 'GraphQL', 'Bun', 'PostgreSQL', 'MongoDB', 'Redis',
  'Prisma', 'Stripe', 'Docker', 'Kubernetes', 'Nginx', 'AWS', 'Turborepo', 'GitHub Actions',
  'Linux', 'Git', 'Postman', 'Claude API',
]

export const education = {
  degree: 'B.E. in Computer Science & Engineering',
  school: 'SSBT College of Engineering & Technology, Jalgaon',
  grade: 'CGPA 7.9 / 10',
  when: 'Feb 2021 — Jun 2025',
}

export const writing = {
  allHref: 'https://vedantbhavsar.medium.com/',
  total: 10,
  posts: [
    {
      title: 'Backend Technologies That We Must Know (Things I Learned the Hard Way).',
      date: 'Jul 2026',
      excerpt: 'A while back I was pretty confident I “knew backend”…',
      href: 'https://vedantbhavsar.medium.com/backend-technologies-that-we-must-know-things-i-learned-the-hard-way-fa10c15fe39e',
    },
    {
      title: 'Next.js Testing in 2025: Vitest + Playwright Setup, Auth, Multi-Browser & CI/CD',
      date: 'Jun 2026',
      excerpt: 'Learn how to set up Vitest for unit testing and Playwright for E2E testing in Next…',
      href: 'https://vedantbhavsar.medium.com/next-js-testing-in-2025-vitest-playwright-setup-auth-multi-browser-ci-cd-20d0480c014d',
    },
    {
      title: 'Kubernetes for Beginners: What It Is and Why You Should Care',
      date: 'Jun 2026',
      excerpt: 'Confused by Kubernetes…',
      href: 'https://vedantbhavsar.medium.com/kubernetes-for-beginners-what-it-is-and-why-you-should-care-669e363c8aac',
    },
  ],
}
