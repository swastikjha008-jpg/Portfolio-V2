import { categorySwatches } from "@/components/ui/keyboard";
import { categories, type CategoryId, type Technology } from "@/lib/technologies";

export function TechnologyDetail({ technology }: { technology: Technology | null }) {
  return (
    <div
      aria-live="polite"
      className="min-h-[13rem] border border-border bg-background p-6 sm:p-8"
    >
      {technology ? (
        <>
          <p className="flex items-center gap-2.5 text-sm text-muted">
            <span
              aria-hidden
              className="size-3 border border-black/20"
              style={{ background: categorySwatches[technology.category] }}
            />
            {categories[technology.category].label}
            <span aria-hidden>/</span>
            {technology.kind}
          </p>
          <h3 className="font-display mt-3 text-4xl leading-none font-bold tracking-[-0.035em] sm:text-5xl">
            {technology.name}
          </h3>
          <p className="mt-4 max-w-[34rem] text-base leading-relaxed text-muted text-pretty">
            {technology.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-2 text-sm">
            {technology.projects.length > 0 ? (
              <>
                <span className="mr-1 text-muted">Used in</span>
                {technology.projects.map((project) => (
                  <a
                    key={project}
                    href="#projects"
                    className="border border-border bg-surface px-2.5 py-1 text-[13px] font-medium transition-colors hover:border-accent hover:text-accent"
                  >
                    {project}
                  </a>
                ))}
              </>
            ) : (
              <span className="text-muted">Part of my wider toolkit.</span>
            )}
          </div>
        </>
      ) : (
        <>
          <h3 className="font-display text-4xl leading-none font-bold tracking-[-0.035em] sm:text-5xl">
            Pick a key.
          </h3>
          <p className="mt-4 max-w-[34rem] text-base leading-relaxed text-muted text-pretty">
            Every colored keycap is a technology I&apos;ve used or am learning. Hover one for its
            name, then click or tap it to see what I&apos;ve built with it.
          </p>
        </>
      )}
    </div>
  );
}

export function CategoryLegend({ counts }: { counts: Record<CategoryId, number> }) {
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-1">
      {(Object.keys(categories) as CategoryId[]).map((id) => (
        <li key={id} className="flex items-center gap-3">
          <span
            aria-hidden
            className="size-4 shrink-0 border border-black/20"
            style={{ background: categorySwatches[id] }}
          />
          <span className="font-medium">{categories[id].label}</span>
          <span className="ml-auto text-muted tabular-nums">{counts[id]}</span>
        </li>
      ))}
    </ul>
  );
}
