import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { site } from "@/lib/site";

const portraitFile = path.join(process.cwd(), "public", site.portrait);

/**
 * Drop a photo at public/images/swastik-portrait.jpg and it replaces the
 * placeholder automatically on the next build. No code change needed.
 */
export function ProfilePortrait() {
  const hasPortrait = fs.existsSync(portraitFile);

  return (
    <figure className="mx-auto w-full max-w-[420px] lg:mr-0 lg:ml-auto">
      <div className="group relative">
        <div
          aria-hidden
          className="absolute inset-0 translate-x-3 translate-y-3 border border-border-strong"
        />
        <div className="relative aspect-[4/5] overflow-hidden border border-border bg-surface shadow-soft">
        {hasPortrait ? (
          <Image
            src={site.portrait}
            alt="Portrait of Swastik Jha"
            fill
            priority
            sizes="(min-width: 1024px) 420px, 90vw"
            className="object-cover object-[50%_22%] transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        ) : (
          <div
            role="img"
            aria-label="Placeholder for a portrait of Swastik Jha"
            className="flex h-full w-full flex-col items-center justify-center gap-5 p-8 text-center"
            style={{
              backgroundImage:
                "repeating-linear-gradient(135deg, transparent 0 11px, var(--border) 11px 12px)",
            }}
          >
            <span className="flex size-24 items-center justify-center border border-border-strong bg-background font-display text-4xl font-bold tracking-tight">
              SJ
            </span>
            <p className="max-w-[16rem] text-sm leading-relaxed text-muted">
              Portrait placeholder. Add your photo at{" "}
              <code className="font-mono text-[12px] text-foreground">
                public/images/swastik-portrait.jpg
              </code>
            </p>
          </div>
        )}
        </div>
      </div>
      <figcaption className="mt-8 flex items-center justify-between text-sm text-muted">
        <span className="font-medium text-foreground">{site.name}</span>
        <span>{site.location}</span>
      </figcaption>
    </figure>
  );
}
