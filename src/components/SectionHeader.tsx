import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  index: string;
  kicker: string;
  title: string;
  /** A word inside `title` to render in italic terracotta. */
  accentWord?: string;
  className?: string;
}

/**
 * Numbered editorial section header: "01 — RECENT WORK" overline,
 * then a Newsreader serif title with one word in italic terracotta.
 * `accentWord` must be a substring of `title` — it is replaced in place
 * by its italic/accent version.
 */
const SectionHeader = ({
  index,
  kicker,
  title,
  accentWord,
  className,
}: SectionHeaderProps) => {
  const renderTitle = () => {
    if (!accentWord || !title.includes(accentWord)) return title;
    const i = title.indexOf(accentWord);
    return (
      <>
        {title.slice(0, i)}
        <em>{title.slice(i, i + accentWord.length)}</em>
        {title.slice(i + accentWord.length)}
      </>
    );
  };

  return (
    <div className={cn("mb-8 md:mb-12", className)}>
      <p className="section-overline mb-3">
        <span className="index">{index}</span>
        <span className="w-4 h-px bg-accent/40 inline-block" />
        {kicker}
      </p>
      <h2 className="editorial-title text-3xl md:text-[40px] leading-[1.1] text-foreground">
        {renderTitle()}
      </h2>
    </div>
  );
};

export default SectionHeader;
