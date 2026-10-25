import SectionHeader from "./SectionHeader";

const AboutMe = () => {
  return (
    <section id="about" className="container mx-auto max-w-[1100px] mt-24 md:mt-32">
      <div className="max-w-[720px]">
        <SectionHeader index="00" kicker="About" title="The Short" accentWord="Short" />
        <p className="text-base md:text-[17px] leading-[1.8] text-muted-foreground mb-4">
          Full Stack Engineer focused on scalable SaaS systems, AI integrations,
          and event-driven backend architecture. Specialized in Next.js, NestJS,
          TypeScript, and PostgreSQL — with hands-on experience in event-driven
          architecture (BullMQ / Redis), AWS (S3, EC2), and monorepo systems.
        </p>
        <p className="text-base md:text-[17px] leading-[1.8] text-muted-foreground">
          Currently building features across a loan operating system at 8byte,
          and shipping open-source tools that I use to learn out loud.
        </p>
      </div>
    </section>
  );
};

export default AboutMe;
