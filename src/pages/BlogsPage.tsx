import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { blogs } from "@/data/blogs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const BlogsPage = () => {
  return (
    <div className="min-h-screen w-full">
      <Navbar />
      <main className="container mx-auto max-w-[1100px] px-5 pt-28 md:pt-36 pb-20">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-[11px] label-caps font-normal hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft size={13} />
          Back
        </Link>

        <p className="section-overline mb-3">
          <span className="index">06</span>
          <span className="w-4 h-px bg-accent/40 inline-block" />
          Writing
        </p>
        <h1 className="editorial-title text-4xl md:text-[52px] leading-[1.05] text-foreground mb-10">
          Field <em>Notes</em>
        </h1>

        <div className="flex flex-col divide-y divide-border border-t border-b border-border max-w-[820px]">
          {blogs.map((post, index) => (
            <a
              key={index}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-1 md:grid-cols-[1fr_auto] gap-2 md:gap-6 items-start py-5 px-1 hover:bg-card/60 transition-colors duration-200"
            >
              <div>
                <p className="editorial-title text-lg md:text-xl text-foreground mb-1 group-hover:text-accent transition-colors duration-200">
                  {post.title}
                </p>
                <p className="text-[13px] text-muted-foreground">{post.description}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {post.date && (
                  <span className="text-[11px] label-caps font-normal">{post.date}</span>
                )}
                <span className="inline-flex items-center gap-1 text-[11px] label-caps font-normal text-muted-foreground group-hover:text-foreground transition-colors">
                  Read
                  <ArrowUpRight size={12} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BlogsPage;
