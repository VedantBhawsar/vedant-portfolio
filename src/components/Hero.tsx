import { ArrowUpRight } from "lucide-react";

const RESUME_URL =
  "https://drive.google.com/file/d/1uZ2Yj19byjA6XJsaXhyOg-tX-khFGHfZ/view?usp=sharing";

const STACK_LABELS = ["Next.js", "NestJS", "PostgreSQL", "Redis", "AWS"];

const Hero = () => {
  const scrollTo = (target: string) => {
    const lenis = (window as any).lenis;
    if (lenis) lenis.scrollTo(target, { offset: -72, duration: 1.2 });
    else document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="container mx-auto max-w-[1100px] pt-28 md:pt-40">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 lg:gap-14 items-start">
        <div>
          <p className="label-caps mb-5 flex items-center gap-3">
            <span className="w-6 h-px bg-accent inline-block" />
            Full Stack Engineer — Bengaluru, India
          </p>

          <h1 className="editorial-title text-[44px] md:text-[64px] leading-[1.05] text-foreground mb-6">
            Systems Built to Be <em>Remembered.</em>
          </h1>

          <p className="text-base md:text-[18px] leading-relaxed text-muted-foreground max-w-[520px] mb-8">
            I design and ship scalable SaaS platforms, AI-powered products, and
            event-driven backends — end to end, with care for the details that
            survive real traffic.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => scrollTo("#work")}
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground text-sm font-medium px-5 py-3 hover:bg-[#7d2319] transition-colors duration-300 focus-ring"
            >
              See Recent Work
              <ArrowUpRight size={15} />
            </button>
            <button
              onClick={() => scrollTo("#contact")}
              className="inline-flex items-center gap-2 border border-foreground text-foreground text-sm font-medium px-5 py-3 hover:bg-foreground hover:text-background transition-colors duration-300 focus-ring"
            >
              Get in touch
            </button>
          </div>
        </div>

        <div className="lg:w-[300px] shrink-0">
          <div className="bg-card border border-border p-6 md:p-7">
            <div className="mx-auto w-32 h-32 rounded-full overflow-hidden mb-5 ring-1 ring-border">
              <img
                src="https://avatars.githubusercontent.com/u/97240349?v=4"
                alt="Vedant Bhavsar"
                className="w-full h-full object-cover"
                draggable={false}
              />
            </div>
            <p className="editorial-title italic text-center text-lg text-foreground">
              Vedant Bhavsar
            </p>
            <p className="text-center text-[11px] label-caps mt-1.5 font-normal">
              Full Stack Systems &amp; Architecture
            </p>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex items-center justify-center gap-2 text-[12px] font-medium border border-border px-3 py-2.5 text-foreground hover:bg-muted transition-colors duration-300 focus-ring"
            >
              View Resume
              <ArrowUpRight size={13} />
            </a>
          </div>

          <div className="mt-4 flex items-center justify-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2e7d32] opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2e7d32]" />
            </span>
            <span className="text-[12px] text-muted-foreground">
              Available for select engagements
            </span>
          </div>
        </div>
      </div>

      <div className="mt-14 md:mt-20">
        <div className="border-t border-border pt-6">
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-0">
            <p className="label-caps shrink-0 md:w-48">Core Stack</p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              {STACK_LABELS.map((label, i) => (
                <span key={label} className="flex items-center gap-3">
                  <span className="text-[13px] text-muted-foreground font-medium tracking-wide">
                    {label}
                  </span>
                  {i < STACK_LABELS.length - 1 && (
                    <span className="text-border text-sm">/</span>
                  )}
                </span>
              ))}
            </div>
            <p className="label-caps mt-3 md:mt-0 md:ml-auto font-normal">
              IST (UTC+5:30)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
