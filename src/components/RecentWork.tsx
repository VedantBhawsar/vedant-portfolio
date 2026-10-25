import { FaGithub } from "react-icons/fa6";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "./SectionHeader";

interface Project {
  heading: string;
  description: string;
  stack?: string;
  github?: string;
  live?: string;
  ongoing?: boolean;
}

const RecentWork = () => {
  const projects: Project[] = [
    {
      heading: "Editorial Portfolio",
      description:
        "A warm, print-inspired personal portfolio — editorial serif typography, archival hairline layout, and a disciplined paper-and-ink aesthetic. Built as a single-page Vite + React experience with smooth scroll and a fully custom design system.",
      stack: "React 18 · Vite · Tailwind CSS · shadcn/ui · Lenis",
      live: "https://photographers-portfolio-nine.vercel.app",
    },
    {
      heading: "Dorayme",
      description:
        "Integrative healthcare platform built as three apps: a doctor portal for patient management, care plans with assigned meditation, sound healing and yoga therapies, clinical notes and progress tracking; a parent app with onboarding, subscription checkout and a guided audio/video library; and an admin console for doctor approvals and content resources.",
      stack: "Next.js 15 · React 19 · TanStack Query · Stripe · shadcn/ui",
      live: "https://dorayme.in",
    },
    {
      heading: "ClipFlow",
      description:
        "Publishing console for YouTube creators: upload a finished video once and ClipFlow handles the rest — direct-to-S3 presigned uploads, an FFmpeg worker for audio and frame extraction, resumable YouTube Data API publishing, and live job progress over SSE.",
      stack: "Next.js · BullMQ · Redis · PostgreSQL · Prisma · FFmpeg · Turborepo",
      github: "https://github.com/VedantBhawsar/clipflow",
      live: "https://clip-flow-web-five.vercel.app",
    },
    {
      heading: "HookScope",
      description:
        "Webhook observability platform for Stripe & GitHub with HMAC signature verification, a real-time event inspector, live failure alerts, and a high-throughput Redis queue ingestion pipeline backed by LocalStack S3.",
      stack: "Next.js · Express · Fastify · Redis · PostgreSQL · Docker",
      github: "https://github.com/VedantBhawsar/HookScope",
      live: "https://hookscope.vedxnt.com",
    },
    {
      heading: "Sniplink",
      description:
        "Full-stack URL shortener SaaS with click analytics, geo/device tracking, subscription billing, and a Redis + LRU cache redirect pipeline achieving ~0.2ms hot-path lookup latency.",
      stack: "React 19 · Express v5 · Bun · PostgreSQL · Redis · Stripe",
      github: "https://github.com/VedantBhawsar/Sniplink",
      live: "https://sniplink-web.vercel.app",
    },
    {
      heading: "DocSense",
      description:
        "Full-stack RAG platform enabling semantic search over user-uploaded documents — a vector similarity pipeline with sub-100ms retrieval latency and an async ingestion pipeline with BullMQ and Redis.",
      stack: "Next.js · NestJS · PostgreSQL · pgvector · Claude API · BullMQ",
      github: "https://github.com/VedantBhawsar/DocSense",
      live: "https://docsense.vedxnt.com",
    },
  ];

  const secondary: Project[] = [
    {
      heading: "Revolution Fuel & Fitness",
      description:
        "Production e-commerce store for a sports nutrition brand — goal-based shopping, bundles, order tracking, and Razorpay checkout.",
      stack: "Next.js · TypeScript · Razorpay · Cloudinary",
      live: "https://revolutionfuelandfitness.com",
      ongoing: true,
    },
    {
      heading: "Reddit Thread Summarizer",
      description:
        "Browser extension that condenses long Reddit threads into key insights using ChatGPT.",
      stack: "TypeScript · Browser Extension API · OpenAI",
      github: "https://github.com/VedantBhawsar/reddit-thread-summarizer",
      live: "https://addons.mozilla.org/en-US/firefox/addon/reddit-thread-to-chatgpt",
    },
    {
      heading: "Letterflow",
      description:
        "Newsletter and email campaign platform with subscriber management, rich composition, and delivery tracking.",
      stack: "Next.js · TypeScript · PostgreSQL",
      github: "https://github.com/VedantBhawsar/letterflow",
      live: "https://letterai.vercel.app",
    },
  ];

  const renderCard = (project: Project, index: number) => (
    <div
      key={index}
      className="group flex flex-col bg-card border border-border hover:border-accent/40 transition-colors duration-300 p-6 md:p-7"
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <span className="editorial-title text-2xl text-accent/80 leading-none">
          {String(index + 1).padStart(2, "0")}
        </span>
        {project.ongoing ? (
          <span className="flex items-center gap-1.5 text-[10px] label-caps font-normal text-[#2e7d32] border border-[#2e7d32]/25 px-2 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2e7d32]" />
            Ongoing
          </span>
        ) : (
          <span className="text-[10px] label-caps font-normal text-muted-foreground border border-border px-2 py-1">
            Live
          </span>
        )}
      </div>

      <h3 className="editorial-title text-xl md:text-[22px] text-foreground mb-2.5">
        {project.heading}
      </h3>
      <p className="text-[14px] leading-[1.7] text-muted-foreground mb-4 flex-1">
        {project.description}
      </p>
      {project.stack && (
        <p className="text-[11px] tracking-wide text-muted-foreground/70 font-medium uppercase mb-5">
          {project.stack}
        </p>
      )}

      <div className="border-t border-border pt-4 flex items-center gap-5">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.heading} GitHub repository`}
            className="inline-flex items-center gap-1.5 text-[12px] font-medium tracking-wide text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            <FaGithub size={14} />
            <span className="uppercase">GitHub</span>
            <ArrowUpRight size={11} />
          </a>
        )}
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.heading} live demo`}
            className="inline-flex items-center gap-1.5 text-[12px] font-medium tracking-wide text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            <span className="uppercase">Live</span>
            <ArrowUpRight size={11} />
          </a>
        )}
      </div>
    </div>
  );

  return (
    <section id="work" className="container mx-auto max-w-[1100px] mt-24 md:mt-32">
      <SectionHeader
        index="01"
        kicker="Recent Work"
        title="Selected Projects"
        accentWord="Projects"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        {projects.map((project, index) => renderCard(project, index))}
      </div>

      <div className="mt-14 md:mt-16">
        <p className="section-overline mb-5">
          <span className="index">—</span>
          <span className="w-4 h-px bg-accent/40 inline-block" />
          Earlier Work
        </p>
        <div className="divide-y divide-border border-t border-b border-border">
          {secondary.map((project, index) => (
            <a
              key={index}
              href={project.live ?? project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-baseline justify-between gap-4 py-4 px-1 hover:bg-card/60 transition-colors duration-200"
            >
              <span className="editorial-title text-lg md:text-xl text-foreground group-hover:text-accent transition-colors duration-200">
                {project.heading}
                {project.ongoing && (
                  <span className="ml-3 inline-flex items-center gap-1.5 text-[10px] label-caps font-normal text-[#2e7d32] align-baseline">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2e7d32]" />
                    Ongoing
                  </span>
                )}
              </span>
              <span className="flex items-center gap-2 text-[11px] label-caps font-normal text-muted-foreground group-hover:text-foreground transition-colors duration-200 shrink-0">
                {project.live ? "Live" : "Source"}
                <ArrowUpRight size={12} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentWork;
