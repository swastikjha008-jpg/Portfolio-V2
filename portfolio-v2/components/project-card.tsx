import { IconBrandGithub } from "@tabler/icons-react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import { ProjectMedia } from "./project-media";

export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <article
      aria-labelledby={`project-${project.slug}`}
      className="group flex h-full flex-col border border-border bg-surface shadow-soft transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <ProjectMedia project={project} priority={priority} />

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex items-baseline justify-between gap-4">
          <h3
            id={`project-${project.slug}`}
            className="font-display text-[1.75rem] leading-tight font-bold tracking-[-0.03em] sm:text-[2rem]"
          >
            {project.name}
          </h3>
          <span aria-hidden className="font-mono text-sm text-muted tabular-nums">
            {project.number}
          </span>
        </div>

        <p className="mt-4 text-[15px] leading-relaxed text-muted text-pretty">{project.description}</p>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="border border-border bg-background px-2.5 py-1 text-[12px] leading-none font-medium"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-8">
          <a
            href={project.repository}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.name} repository on GitHub (opens in a new tab)`}
            className="group/link inline-flex items-center gap-2 border-b border-foreground pb-1 text-[15px] font-medium transition-colors hover:border-accent hover:text-accent"
          >
            <IconBrandGithub className="size-[18px]" stroke={1.6} aria-hidden />
            View Repository
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transition-none"
              aria-hidden
            />
          </a>
        </div>
      </div>
    </article>
  );
}
