import Image from "next/image";
import Link from "next/link";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import { Project } from "@/types/project";
import ProjectIcon from "@/components/ProjectIcon";
import { getDictionary } from "@/lib/preferences";

const iconLink =
  "relative z-[2] inline-flex h-11 w-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-charcoal-lighter hover:text-ink";

// Each project is a gold folder with the app's screens tucked inside. On
// hover (or keyboard focus) the screens slide out and fan open. The whole
// folder opens the project page; the GitHub and App Store icons sit above it.
export default function ProjectCard({ project }: { project: Project }) {
  const t = getDictionary();
  const isCaseStudy = project.status === "UI/UX Case Study";
  const viewLabel = isCaseStudy ? t.projects.viewCaseStudy : t.projects.viewProject;
  // A link set to "#" in data/projects.ts means "no link" (for example a
  // private repo), so its icon is not shown at all.
  const hasGithubLink =
    Boolean(project.links.github) && project.links.github !== "#";
  const hasLiveLink =
    Boolean(project.links.live) && project.links.live !== "#";
  const screens = project.gallery.slice(0, 3);
  // Slots: 0 left, 1 middle, 2 right. Two screens take the outer slots.
  const slots = screens.length === 1 ? [1] : screens.length === 2 ? [0, 2] : [0, 1, 2];

  return (
    <article className="folder">
      <span className="folder-back" aria-hidden="true" />

      <div className="folder-papers" aria-hidden="true">
        {screens.map((src, index) => (
          <span
            key={src}
            className={`folder-paper ${project.galleryFramed ? "is-framed" : ""}`}
            data-slot={slots[index]}
          >
            <Image src={src} alt="" fill sizes="140px" />
          </span>
        ))}
      </div>

      <div className="folder-front">
        <div className="flex items-center gap-3">
          <ProjectIcon project={project} size={96} className="h-12 w-12 shrink-0" />
          <div className="min-w-0">
            <h3 className="text-xl font-medium leading-tight text-ink">
              <Link href={`/projects/${project.slug}`} className="folder-link">
                {project.title}
              </Link>
            </h3>
            <p className="mt-1 text-sm font-normal text-accent-light">{project.roleTitle}</p>
          </div>
        </div>

        <p className="mt-4 line-clamp-3 text-[0.95rem] leading-relaxed text-muted">
          {project.description}
        </p>

        <ul dir="ltr" className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[0.8rem] font-normal text-muted rtl:justify-end">
          {(project.cardTech ?? project.tech).map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="rounded-full border border-charcoal-border px-3 py-1 text-xs text-muted">
            {t.projectStatus[project.status] ?? project.status}
          </span>

          <div className="flex items-center gap-1">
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
            <span
              aria-hidden="true"
              title={viewLabel}
              className="folder-arrow inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-ink"
            >
              <ArrowUpRight size={18} className="rtl:-scale-x-100" />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
