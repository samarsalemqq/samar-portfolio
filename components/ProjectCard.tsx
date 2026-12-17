import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import { Project } from "@/types/project";
import ProjectIcon from "@/components/ProjectIcon";
import { getDictionary } from "@/lib/preferences";

// Where each screen sits on the stage, in screen widths from the centre.
// Neighbours overlap a little, so there is never a gap between them.
const positions: Record<number, number[]> = { 1: [0], 2: [-0.5, 0.5], 3: [-1, 0, 1] };

const iconLink =
  "relative z-[2] inline-flex h-11 w-11 items-center justify-center rounded-full border border-charcoal-border text-muted transition-colors hover:border-accent hover:text-ink";

// One project per row, magazine style: a big serif title, its standout fact,
// and the app's screens large on a soft stage. Rows alternate sides.
// The whole row opens the project page; GitHub and App Store links sit above it.
export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const t = getDictionary();
  const isCaseStudy = project.status === "UI/UX Case Study";
  const viewLabel = isCaseStudy ? t.projects.viewCaseStudy : t.projects.viewProject;
  // A link set to "#" in data/projects.ts means "no link" (for example a
  // private repo), so its icon is not shown at all.
  const hasGithubLink = Boolean(project.links.github) && project.links.github !== "#";
  const hasLiveLink = Boolean(project.links.live) && project.links.live !== "#";
  const screens = project.gallery.slice(0, 3);
  const flipped = index % 2 === 1;

  return (
    <article data-scrub data-spot className={`work${flipped ? " work--flip" : ""}`}>
      <div className="work-text">
        <div className="flex items-center gap-3 text-sm text-muted">
          <span className="tabular-nums text-accent-light">{String(index + 1).padStart(2, "0")}</span>
          <span aria-hidden="true" className="h-px w-8 bg-charcoal-border" />
          <span>{project.category}</span>
        </div>

        <div className="mt-6 flex items-center gap-4">
          <ProjectIcon project={project} size={112} className="h-14 w-14 shrink-0" />
          <h3 className="font-display text-5xl leading-none text-ink sm:text-6xl">
            <Link href={`/projects/${project.slug}`} className="work-link">
              {project.title}
            </Link>
          </h3>
        </div>

        {project.highlight ? (
          <p className="mt-6 text-lg font-normal text-accent-light">{project.highlight}</p>
        ) : null}

        <p className="mt-4 max-w-md text-[1.05rem] leading-relaxed text-muted">
          {project.description}
        </p>

        <p className="mt-5 text-sm text-soft">
          {(project.cardTech ?? project.tech).join(" · ")}
        </p>

        <div className="mt-8 flex items-center gap-2">
          <span
            aria-hidden="true"
            className="work-cta inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-accent-ink"
          >
            {viewLabel}
            <ArrowUpRight size={17} />
          </span>
          {hasGithubLink ? (
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${project.title}: ${t.a11y.projectGithub}`}
              className={iconLink}
            >
              <Github size={18} aria-hidden="true" />
            </a>
          ) : null}
          {hasLiveLink ? (
            <a
              href={project.links.live}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${project.title}: ${t.a11y.projectLive}`}
              className={iconLink}
            >
              <ExternalLink size={18} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>

      <div className="work-stage" aria-hidden="true">
        <div className="work-shots">
          {screens.map((src, slot) => (
            <span
              key={src}
              className={`work-shot${project.galleryFramed ? " is-framed" : ""}`}
              data-side={positions[screens.length][slot] === 0 ? undefined : positions[screens.length][slot] < 0 ? "start" : "end"}
              style={{ "--x": positions[screens.length][slot], "--i": slot } as CSSProperties}
            >
              <Image src={src} alt="" fill sizes="(min-width: 1024px) 240px, 40vw" />
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
