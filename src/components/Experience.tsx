import { MapPin } from "lucide-react";
import SectionHeader from "./SectionHeader";

interface ExperienceEntry {
  location?: string;
  company: string;
  role: string;
  timePeriod: string;
  ongoing?: boolean;
  description: string[];
}

const experiences: ExperienceEntry[] = [
  {
    location: "Bengaluru, Karnataka, India",
    company: "8byte",
    role: "Full Stack Engineer",
    timePeriod: "Oct 2026 – Present",
    ongoing: true,
    description: [
      "Building features across a loan operating system that manages the lending lifecycle, from loan origination and application processing to disbursement and repayment.",
      "Developing borrower and lender-facing workflows, including KYC and document verification, credit assessment, and loan approval flows.",
      "Working on loan servicing modules such as EMI schedules, repayment tracking, and account statements, with a focus on data accuracy and compliance.",
    ],
  },
  {
    location: "Remote",
    company: "SimuPhish",
    role: "Full Stack Developer",
    timePeriod: "Jun 2025 – Oct 2026",
    description: [
      "Built and integrated an AI voice agent platform end-to-end using Next.js and PostgreSQL, including Twilio number management, Retell AI agent configuration, and a custom call orchestration layer via an internal calling API.",
      "Engineered an embeddable chatbot with a knowledge base ingestion pipeline, allowing clients to deploy a trained assistant to their website via a single script tag — handling auth, session state, and KB management.",
      "Led a major product release collaborating with backend, design, and frontend teams — delivered a drag-and-drop customisable analytics dashboard, chat-based conversational training module, PDF report generation, and platform localisation.",
      "Deployed multiple client applications using Docker, Nginx, and Kubernetes, and maintained CI/CD pipelines for automated build and release workflows.",
    ],
  },
  {
    location: "Remote",
    company: "Real List Pvt. Ltd.",
    role: "Full Stack Intern",
    timePeriod: "Jun 2024 – Sept 2024",
    description: [
      "Built core platform features end-to-end — property search with filters, listings management, agent profiles, and a subscription billing system — as part of a 4-person dev team using Next.js, Express.js, and MongoDB.",
      "Designed a property billing and tax calculation engine that auto-generates itemised cost breakdowns for real estate transactions, replacing a fully manual process and cutting invoice preparation from hours to seconds.",
      "Built an analytics dashboard backed by MongoDB aggregation pipelines, surfacing key platform metrics to agents and admins in real time.",
    ],
  },
  {
    location: "Pune, India · Hybrid",
    company: "ContractFlo Technologies",
    role: "Full Stack Developer Intern",
    timePeriod: "Jun 2024 – Oct 2024",
    description: [
      "Developed and maintained responsive web applications using React.js for the frontend and Express.js for the backend.",
      "Optimized application performance and ensured seamless integration between frontend and backend systems.",
      "Worked with MongoDB, Redux, and Docker across the full stack.",
    ],
  },
  {
    location: "Chandigarh, India · Remote",
    company: "BizzyKa",
    role: "Frontend Developer Intern",
    timePeriod: "Jan 2024 – May 2024",
    description: [
      "Developed and optimized an ERP platform using Next.js, improving performance and user experience.",
      "Integrated Express.js backend APIs for seamless data flow across the platform.",
      "Improved page load times through code refactoring and performance best practices using TypeScript and Tailwind CSS.",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="container mx-auto max-w-[1100px] mt-24 md:mt-32">
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-10 lg:gap-16">
        <div>
          <SectionHeader
            index="02"
            kicker="Experience"
            title="Where I've Worked"
            accentWord="Worked"
            className="mb-6 lg:mb-0 lg:sticky lg:top-24"
          />
          <p className="hidden lg:block text-[13px] leading-[1.7] text-muted-foreground max-w-[220px]">
            Five years of shipping across early-stage products and product
            companies — full stack, end to end.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-[3px] top-2 bottom-2 w-px bg-border" />

          <div className="flex flex-col gap-10">
            {experiences.map((exp, index) => (
              <div key={index} className="relative">
                {index === 0 && <div className="absolute -top-10 left-0 right-0 h-10" />}

                <div className="relative pl-8">
                  <div
                    className={`absolute left-0 top-[6px] w-[7px] h-[7px] ${
                      exp.ongoing ? "bg-accent" : "bg-muted-foreground/40"
                    }`}
                  />

                  {index < experiences.length - 1 ? (
                    <div className="border-b border-border pb-10" />
                  ) : null}

                  <div className="flex items-center gap-2 mb-1.5">
                    <MapPin size={13} className="text-muted-foreground/60" />
                    <span className="text-[11px] label-caps font-normal">
                      {exp.location}
                    </span>
                    {exp.ongoing && (
                      <span className="flex items-center gap-1.5 text-[10px] label-caps font-normal text-[#2e7d32]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2e7d32]" />
                        Ongoing
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline justify-between gap-4 flex-wrap mb-1.5">
                    <h3 className="editorial-title text-xl md:text-[22px] text-foreground">
                      {exp.company}
                    </h3>
                    <span className="text-[11px] label-caps font-normal whitespace-nowrap">
                      {exp.timePeriod}
                    </span>
                  </div>

                  <p className="text-sm font-medium text-muted-foreground mb-4">
                    {exp.role}
                  </p>

                  <ul className="space-y-3">
                    {exp.description.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 bg-accent/60 mt-[7px] flex-shrink-0" />
                        <span className="text-[14px] text-muted-foreground leading-[1.7]">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
