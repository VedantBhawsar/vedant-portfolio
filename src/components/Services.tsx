import { LayoutPanelTop, Server, Bot } from "lucide-react";
import SectionHeader from "./SectionHeader";

const services = [
  {
    icon: LayoutPanelTop,
    heading: "Product & Frontend",
    description:
      "Responsive, high-fidelity interfaces built with Next.js and React — from marketing sites to complex SaaS dashboards, tuned for performance and pixel-perfect craft.",
  },
  {
    icon: Server,
    heading: "Backend & Infrastructure",
    description:
      "Event-driven APIs and data pipelines with Node, NestJS, and PostgreSQL — queues, Redis, observability, and the boring reliability that keeps products live.",
  },
  {
    icon: Bot,
    heading: "AI Integrations",
    description:
      "Production AI features: voice agents, RAG search, embeddings, and LLM-powered workflows wired into real product surfaces with measurable outcomes.",
  },
];

const Services = () => {
  return (
    <section className="container mx-auto max-w-[1100px] mt-24 md:mt-32">
      <SectionHeader
        index="02"
        kicker="What I Do"
        title="Areas of Focus"
        accentWord="Focus"
        className="mb-10 md:mb-14"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border border border-border">
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <div
              key={index}
              className="bg-card p-6 md:p-8 group hover:bg-popover transition-colors duration-300"
            >
              <Icon size={22} className="text-foreground/70 mb-6 group-hover:text-accent transition-colors duration-300" />
              <h3 className="editorial-title text-[20px] text-foreground mb-2.5">
                {service.heading}
              </h3>
              <p className="text-[14px] leading-[1.7] text-muted-foreground">
                {service.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Services;
