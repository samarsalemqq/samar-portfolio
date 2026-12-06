import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { getDictionary } from "@/lib/preferences";

// Awards, newest first. Each one shows its photo, the event and the project
// it was won for. Entries live in data/i18n.ts, in both languages.
export default function Awards() {
  const t = getDictionary();
  const { awards } = t;

  return (
    <section id="awards" className="container-site py-7 sm:py-9 lg:py-12">
      <SectionHeading title={awards.title} />

      <div className="flex flex-col gap-5">
        {awards.items.map((award) => (
          <article
            key={award.title}
            data-reveal
            data-spot
            className="spot grid overflow-hidden rounded-3xl border border-charcoal-border bg-charcoal-light transition-colors duration-300 hover:border-accent sm:grid-cols-[minmax(0,280px)_1fr]"
          >
            <div className="award-photo relative aspect-[4/3] sm:aspect-auto sm:min-h-[260px]">
              <Image
                src={award.image}
                alt={award.imageAlt}
                fill
                sizes="(min-width: 640px) 280px, 100vw"
                className="object-cover object-[50%_62%]"
              />
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-8">
              <p className="text-sm font-normal text-accent-light">{award.year}</p>
              <h3 className="mt-2 text-2xl font-medium leading-tight text-ink">{award.title}</h3>
              <p className="mt-1 text-sm text-muted">{award.event}</p>
              <p className="mt-4 max-w-xl leading-relaxed text-soft">{award.description}</p>
              <Link
                href={`/projects/${award.project}`}
                className="relative z-[2] mt-6 inline-flex min-h-11 w-fit items-center rounded-full border border-charcoal-border px-5 text-sm font-medium text-ink transition-colors hover:border-accent"
              >
                {t.projects.viewProject}
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
