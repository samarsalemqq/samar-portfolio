import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { getDictionary } from "@/lib/preferences";

// Awards, newest first: the photo large beside the story, no card around it.
// Entries live in data/i18n.ts, in both languages.
export default function Awards() {
  const t = getDictionary();
  const { awards } = t;

  return (
    <section id="awards" className="container-site py-20 lg:py-28">
      <SectionHeading number={2} title={awards.title} />

      <div className="flex flex-col gap-16">
        {awards.items.map((award) => (
          <article
            key={award.title}
            data-reveal
            className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16"
          >
            <div className="award-photo relative aspect-[4/3] overflow-hidden rounded-[2rem]">
              <Image
                src={award.image}
                alt={award.imageAlt}
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover object-[50%_62%]"
              />
            </div>

            <div>
              <p className="text-sm tabular-nums text-accent-light">{award.year}</p>
              <h3 className="font-display mt-4 text-5xl leading-[1.05] text-ink sm:text-6xl">
                {award.title}
              </h3>
              <p className="mt-4 text-muted">{award.event}</p>
              <p className="mt-6 text-xl text-soft">{award.description}</p>
              <Link
                href={`/projects/${award.project}`}
                className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full border border-charcoal-border px-5 text-sm font-medium text-ink transition-colors hover:border-accent"
              >
                {t.projects.viewProject}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
