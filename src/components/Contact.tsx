import { useState } from "react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { Copy, Check, ArrowUpRight } from "lucide-react";
import SectionHeader from "./SectionHeader";

interface SocialLink {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  url: string;
  label: string;
}

const socialLinks: SocialLink[] = [
  {
    icon: FaGithub,
    url: "https://github.com/VedantBhawsar",
    label: "GitHub",
  },
  {
    icon: FaLinkedin,
    url: "https://linkedin.com/in/vedantbhawsar",
    label: "LinkedIn",
  },
  {
    icon: FaXTwitter,
    url: "https://x.com/VedantBhawsar8",
    label: "X",
  },
];

const EMAIL = "vedxntbhavsar@gmail.com";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <section id="contact" className="container mx-auto max-w-[1100px] mt-24 md:mt-32">
      <SectionHeader
        index="07"
        kicker="Contact"
        title="Let's Talk."
        accentWord="Talk."
      />

      <div className="max-w-[560px]">
        <p className="text-base md:text-[17px] leading-[1.8] text-muted-foreground">
          Drop me a DM — always up for a tech talk, a side project, or a new
          opportunity. I read everything that lands in my inbox.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-0 sm:divide-x sm:divide-border">
          <button
            onClick={copyEmail}
            className="flex items-center gap-2.5 text-[13px] font-medium text-foreground hover:text-accent transition-colors duration-300 focus-ring"
            aria-label="Copy email to clipboard"
          >
            {copied ? (
              <Check size={15} className="text-[#2e7d32]" />
            ) : (
              <Copy size={15} className="text-muted-foreground" />
            )}
            <span className="font-mono text-[13px] tracking-tight">
              {copied ? "Copied to clipboard" : EMAIL}
            </span>
          </button>

          {socialLinks.map((social, index) => {
            const Icon = social.icon;
            return (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex items-center gap-2.5 text-[13px] font-medium text-foreground hover:text-accent transition-colors duration-300 focus-ring sm:pl-6 group"
              >
                <Icon size={15} className="text-muted-foreground group-hover:text-foreground transition-colors duration-300" />
                <span>
                  {social.label}
                  <ArrowUpRight size={11} className="inline-block ml-1 -translate-y-0.5" />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Contact;
