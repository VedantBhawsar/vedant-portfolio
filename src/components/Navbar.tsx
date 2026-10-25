import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_ITEMS = [
  { name: "Work", target: "#work" },
  { name: "About", target: "#about" },
  { name: "Experience", target: "#experience" },
  { name: "Writing", target: "#blogs" },
  { name: "Contact", target: "#contact" },
];

const RESUME_URL =
  "https://drive.google.com/file/d/1uZ2Yj19byjA6XJsaXhyOg-tX-khFGHfZ/view?usp=sharing";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleScrollClick = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    const lenis = (window as any).lenis;
    if (lenis) {
      lenis.scrollTo(target, { offset: -72, duration: 1.2 });
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-sm border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto max-w-[1100px]">
        <div className="flex items-center justify-between h-16 md:h-[72px]">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 focus-ring"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            <div className="relative w-6 h-6">
              <Menu
                className={`absolute inset-0 text-foreground transition-all duration-300 ${
                  isOpen ? "opacity-0 rotate-45 scale-75" : "opacity-100 rotate-0 scale-100"
                }`}
                size={22}
              />
              <X
                className={`absolute inset-0 text-foreground transition-all duration-300 ${
                  isOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-45 scale-75"
                }`}
                size={22}
              />
            </div>
          </button>

          <a
            href="#hero"
            onClick={(e) => handleScrollClick(e, "#hero")}
            className="editorial-title text-xl md:text-[22px] italic text-foreground tracking-tight"
          >
            Vedant Bhavsar
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.name}
                href={item.target}
                onClick={(e) => handleScrollClick(e, item.target)}
                className="text-[13px] font-medium tracking-wide text-nav hover:text-foreground transition-colors duration-300 focus-ring rounded-sm px-1 py-0.5"
              >
                {item.name}
              </a>
            ))}
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-accent text-accent-foreground text-[13px] font-medium px-4 py-2 hover:bg-[#7d2319] transition-colors duration-300 focus-ring"
            >
              View Resume
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
            isOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-1 py-5 pb-6 border-t border-border bg-background">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.name}
                href={item.target}
                onClick={(e) => handleScrollClick(e, item.target)}
                className="text-sm font-medium text-nav hover:text-foreground py-2 px-1 transition-colors"
              >
                {item.name}
              </a>
            ))}
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 bg-accent text-accent-foreground text-sm font-medium px-4 py-2.5 hover:bg-[#7d2319] transition-colors"
            >
              View Resume
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
