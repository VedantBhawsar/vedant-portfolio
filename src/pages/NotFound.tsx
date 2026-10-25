import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: Non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen w-full">
      <Navbar />
      <main className="container mx-auto max-w-[1100px] flex flex-col items-center justify-center min-h-[60vh] text-center py-20">
        <p className="section-overline mb-4">
          <span className="index">404</span>
          <span className="w-4 h-px bg-accent/40 inline-block" />
          Not Found
        </p>
        <h1 className="editorial-title text-4xl md:text-[52px] text-foreground mb-6">
          This page <em>wanders off.</em>
        </h1>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-accent text-accent-foreground text-sm font-medium px-5 py-3 hover:bg-[#7d2319] transition-colors duration-300 focus-ring"
        >
          Return Home
        </Link>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
