import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

const EMAIL = "vedxntbhavsar@gmail.com";

const ContactLinks = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="container mx-auto max-w-[1100px] mt-8 md:mt-10">
      <div className="border-t border-border pt-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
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

        <div className="flex items-center gap-7">
          <a
            href="https://github.com/VedantBhawsar"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[13px] font-medium text-foreground hover:text-accent transition-colors duration-300 focus-ring group"
            aria-label="Visit GitHub profile"
          >
            <FaGithub size={15} className="text-muted-foreground group-hover:text-foreground transition-colors" />
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/vedantbhawsar"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[13px] font-medium text-foreground hover:text-accent transition-colors duration-300 focus-ring group"
            aria-label="Visit LinkedIn profile"
          >
            <FaLinkedin size={15} className="text-muted-foreground group-hover:text-foreground transition-colors" />
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactLinks;
