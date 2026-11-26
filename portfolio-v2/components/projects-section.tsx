import { projects } from "@/lib/projects";
import { GitHubCTA } from "./github-cta";
import { ProjectCard } from "./project-card";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-20 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHeading
          id="projects-title"
          title="Selected Work"
          description="A selection of things I've designed, engineered, and built."
        />

        <ul className="mt-14 grid list-none grid-cols-1 gap-8 lg:mt-20 lg:grid-cols-2 lg:gap-x-10 lg:gap-y-10">
          {projects.map((project, i) => (
            <li key={project.slug} className="lg:[&:nth-child(even)]:mt-20">
              <Reveal delay={(i % 2) * 0.08} className="h-full">
                <ProjectCard project={project} priority={i < 2} />
              </Reveal>
            </li>
          ))}
        </ul>

        <GitHubCTA />
      </div>
    </section>
  );
}
