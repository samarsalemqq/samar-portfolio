import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { projects } from "@/data/projects";
import HeroPhone, { type PhoneApp } from "@/components/HeroPhone";
import { getDictionary } from "@/lib/preferences";

export default function Hero() {
  const t = getDictionary();
  const apps: PhoneApp[] = projects
    // Only phone apps belong on the phone; StepAware is a hardware project.
    .filter(
      (project) =>
        project.published &&
        project.icon &&
        project.gallery.length > 0 &&
        project.category.includes("Application"),
    )
    .map((project) => ({
      slug: project.slug,
      title: project.title,
      icon: project.icon as string,
      iconIsLogo: Boolean(project.iconIsLogo),
      screens: project.gallery,
      framed: Boolean(project.galleryFramed),
    }));

  return (
    <section id="home" className="hero container-site">
      <div className="hero-pitch">
        <p className="mb-4 font-normal text-accent-light">{t.hero.who}</p>
        <h1 className="font-display text-balance text-[3.2rem] leading-[1] sm:text-7xl lg:text-[5.4rem]">
          {t.hero.headline}
        </h1>
        <p className="mt-5 max-w-[30em] text-balance text-muted max-lg:mx-auto sm:text-lg">
          {t.hero.lead}
        </p>
        <div className="mt-8 flex flex-wrap gap-3 max-lg:justify-center">
          <Link
            href="/#projects"
            className="btn-shine inline-flex min-h-12 items-center rounded-full bg-accent px-7 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-dark"
          >
            {t.hero.viewProjects}
          </Link>
          <a
            href={siteConfig.cvPath}
            download
            className="inline-flex min-h-12 items-center rounded-full border border-charcoal-border bg-charcoal-light px-7 text-sm font-medium transition-colors hover:border-accent"
          >
            {t.hero.downloadCv}
          </a>
        </div>
      </div>

      <HeroPhone
        apps={apps}
        labels={{
          pause: t.hero.pauseScreens,
          play: t.hero.playScreens,
          screenshot: t.projectPage.screenshotAlt,
        }}
      />
    </section>
  );
}
