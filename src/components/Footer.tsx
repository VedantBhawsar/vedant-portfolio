const Footer = () => {
  return (
    <footer className="container mx-auto max-w-[1100px] mt-24 md:mt-32 pb-10">
      <div className="border-t border-border pt-5 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <p className="text-[11px] label-caps font-normal">
          © 2026 Vedant Bhavsar · Handcrafted in Bengaluru, India
        </p>
        <div className="flex items-center gap-6">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              const lenis = (window as any).lenis;
              if (lenis) lenis.scrollTo(0, { duration: 1.2 });
              else window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="text-[11px] label-caps font-normal text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            Back to Top
          </a>
          <a
            href="/blogs"
            className="text-[11px] label-caps font-normal text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            Writing
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
