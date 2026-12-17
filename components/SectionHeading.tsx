import type { CSSProperties } from "react";
import SplitText from "@/components/SplitText";

interface SectionHeadingProps {
  title: string;
  description?: string;
  /** Section number shown above the title, e.g. 1 becomes "01". */
  number?: number;
  /** Gap below the heading block, before the section's content starts. */
  spacing?: string;
}

// Editorial heading used at the top of every homepage section: a hairline,
// the section number, then a large serif title that rises word by word.
export default function SectionHeading({
  title,
  description,
  number,
  spacing = "mb-12 lg:mb-16",
}: SectionHeadingProps) {
  return (
    <div data-reveal="split" className={`${spacing} border-t border-charcoal-border pt-6`}>
      {number ? (
        <p className="mb-5 text-sm font-normal tabular-nums text-accent-light">
          {String(number).padStart(2, "0")}
        </p>
      ) : null}
      <h2
        className="font-display max-w-4xl text-balance text-5xl leading-[1.02] text-ink sm:text-6xl lg:text-7xl"
        style={{ "--d": "90ms" } as CSSProperties}
      >
        <SplitText text={title} />
      </h2>
      {description ? (
        <div className="split-part" style={{ "--i": 6 } as CSSProperties}>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{description}</p>
        </div>
      ) : null}
    </div>
  );
}
