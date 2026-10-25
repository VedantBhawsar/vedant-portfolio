import SectionHeader from "./SectionHeader";

interface EducationEntry {
  degree: string;
  timePeriod: string;
  institution: string;
}

const education: EducationEntry[] = [
  {
    degree: "B.E. in Computer Science & Engineering",
    timePeriod: "Feb 2021 – Jun 2025",
    institution: "SSBT College of Engineering & Technology, Jalgaon · CGPA 7.9/10",
  },
];

const Education = () => {
  return (
    <section className="container mx-auto max-w-[1100px] mt-24 md:mt-32">
      <SectionHeader
        index="05"
        kicker="Education"
        title="Academics"
        accentWord="Academics"
      />

      <div className="space-y-6">
        {education.map((edu, index) => (
          <div key={index} className="flex items-baseline justify-between gap-4 flex-wrap">
            <div>
              <h3 className="editorial-title text-xl text-foreground">
                {edu.degree}
              </h3>
              <p className="text-[13px] text-muted-foreground mt-1">
                {edu.institution}
              </p>
            </div>
            <span className="text-[11px] label-caps font-normal">{edu.timePeriod}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
