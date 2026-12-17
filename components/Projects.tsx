import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { getDictionary } from "@/lib/preferences";

export default function Projects() {
  const t = getDictionary();

  return (
    <section id="projects" className="container-site py-16 lg:py-24">
      <SectionHeading number={1} title={t.projects.title} description={t.projects.description} />

      <div className="flex flex-col gap-24 lg:gap-32">
        {projects
          .filter((project) => project.published)
          .map((project, index) => (
            // The reveal sits on a wrapper so it doesn't fight the row's own transitions.
            <div key={project.slug} data-reveal>
              <ProjectCard project={project} index={index} />
            </div>
          ))}
      </div>
    </section>
  );
}
