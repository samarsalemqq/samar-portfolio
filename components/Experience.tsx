import type { CSSProperties } from "react";
import SectionHeading from "@/components/SectionHeading";
import { getDictionary } from "@/lib/preferences";

// Work history on a paper band: one row per company, its roles listed newest
// first. Entries live in data/i18n.ts, in both languages.
export default function Experience() {
  const { experience } = getDictionary();

  return (
    <section id="experience" className="band-flip py-20 lg:py-28">
      <div className="container-site">
        <SectionHeading number={3} title={experience.title} />

        <ol>
          {experience.items.map((item, index) => (
            <li
              key={item.company}
              data-reveal
              className="exp-row group grid gap-8 border-t border-charcoal-border py-10 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-16 lg:py-14"
              style={{ "--d": `${index * 120}ms` } as CSSProperties}
            >
              <div>
                <h3 className="font-display text-3xl leading-tight text-ink transition-colors duration-500 group-hover:text-accent-light lg:text-4xl">
                  {item.company}
                </h3>
                {item.current ? (
                  <p className="mt-4 inline-flex items-center gap-2 text-sm text-accent-light">
                    <span className="relative flex h-2.5 w-2.5">
                      <span
                        aria-hidden="true"
                        className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden"
                      />
                      <span className="relative h-2.5 w-2.5 rounded-full bg-accent" />
                    </span>
                    {item.roles[0].period}
                  </p>
                ) : null}
              </div>

              <div className="space-y-10">
                {item.roles.map((role) => (
                  <div key={role.role}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <p className="text-xl font-medium text-ink">{role.role}</p>
                      {role.period ? (
                        <p className="text-sm tabular-nums text-muted">{role.period}</p>
                      ) : null}
                    </div>
                    <p className="mt-3 max-w-3xl leading-relaxed text-soft">{role.description}</p>
                    {role.tech && role.tech.length > 0 ? (
                      <p className="mt-4 text-sm text-muted">
                        {role.tech.join(" · ")}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
