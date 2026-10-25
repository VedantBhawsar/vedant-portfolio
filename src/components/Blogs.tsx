import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { blogs } from "@/data/blogs";
import SectionHeader from "./SectionHeader";

const PREVIEW_COUNT = 3;

const Blogs = () => {
  const preview = blogs.slice(0, PREVIEW_COUNT);

  return (
    <section id="blogs" className="container mx-auto max-w-[1100px] mt-24 md:mt-32">
      <div className="flex items-end justify-between gap-6">
        <SectionHeader
          index="06"
          kicker="Writing"
          title="Field Notes"
          accentWord="Field"
          className="mb-0"
        />
        {blogs.length > PREVIEW_COUNT && (
          <Link
            to="/blogs"
            className="hidden md:inline-flex items-center gap-1.5 text-[12px] label-caps font-normal hover:text-foreground transition-colors mb-2"
          >
            View all {blogs.length}
            <ArrowUpRight size={13} />
          </Link>
        )}
      </div>

      <div className="flex flex-col divide-y divide-border border-t border-b border-border">
        {preview.map((post, index) => (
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

      {blogs.length > PREVIEW_COUNT && (
        <div className="md:hidden mt-5">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-1.5 text-[12px] label-caps font-normal hover:text-foreground transition-colors"
          >
            View all {blogs.length}
            <ArrowUpRight size={13} />
          </Link>
        </div>
      )}
    </section>
  );
};

export default Blogs;
