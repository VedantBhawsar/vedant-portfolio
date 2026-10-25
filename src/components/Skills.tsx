import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiShadcnui,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiPrisma,
  SiDocker,
  SiKubernetes,
  SiNestjs,
  SiGit,
  SiPostman,
  SiGraphql,
  SiNginx,
  SiGithubactions,
  SiTurborepo,
  SiRedux,
  SiStripe,
  SiBun,
  SiLinux,
  SiAnthropic,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import SectionHeader from "./SectionHeader";

interface Skill {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  name: string;
}

const skills: Skill[] = [
  { icon: SiJavascript, name: "JavaScript" },
  { icon: SiTypescript, name: "TypeScript" },
  { icon: SiReact, name: "React" },
  { icon: SiNextdotjs, name: "Next.js" },
  { icon: SiTailwindcss, name: "Tailwind CSS" },
  { icon: SiShadcnui, name: "shadcn/ui" },
  { icon: SiRedux, name: "Redux" },
  { icon: SiNodedotjs, name: "Node.js" },
  { icon: SiNestjs, name: "NestJS" },
  { icon: SiExpress, name: "Express.js" },
  { icon: SiGraphql, name: "GraphQL" },
  { icon: SiBun, name: "Bun" },
  { icon: SiPostgresql, name: "PostgreSQL" },
  { icon: SiMongodb, name: "MongoDB" },
  { icon: SiRedis, name: "Redis" },
  { icon: SiPrisma, name: "Prisma" },
  { icon: SiStripe, name: "Stripe" },
  { icon: SiDocker, name: "Docker" },
  { icon: SiKubernetes, name: "Kubernetes" },
  { icon: SiNginx, name: "Nginx" },
  { icon: FaAws, name: "AWS" },
  { icon: SiTurborepo, name: "Turborepo" },
  { icon: SiGithubactions, name: "GitHub Actions" },
  { icon: SiLinux, name: "Linux" },
  { icon: SiGit, name: "Git" },
  { icon: SiPostman, name: "Postman" },
  { icon: SiAnthropic, name: "Claude API" },
];

const Skills = () => {
  return (
    <section id="skills" className="container mx-auto max-w-[1100px] mt-24 md:mt-32">
      <SectionHeader
        index="04"
        kicker="Skills & Tools"
        title="The Toolkit"
        accentWord="The"
      />

      <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-x-6 gap-y-8 bg-card border border-border p-6 md:p-10">
        {skills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <div key={index} className="flex flex-col items-center gap-2.5 text-center">
              <Icon size={22} className="text-foreground/80" />
              <span className="text-[12px] font-medium text-muted-foreground">
                {skill.name}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;
