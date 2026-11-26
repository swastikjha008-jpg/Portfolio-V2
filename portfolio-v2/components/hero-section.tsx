import { IconBrandGithub } from "@tabler/icons-react";
import { ArrowDown } from "lucide-react";
import { site } from "@/lib/site";
import { ProfilePortrait } from "./profile-portrait";

const rise = (i: number) => ({ "--i": i }) as React.CSSProperties;

export function HeroSection() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-14 px-5 pt-10 pb-20 sm:px-8 md:pt-16 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-12 lg:gap-10 lg:pb-24">
        <div className="lg:col-span-8">
          <p
            className="hero-rise mb-8 inline-flex items-center gap-2.5 border border-border bg-surface px-3.5 py-2 text-[13px] text-muted"
            style={rise(0)}
          >
            <span aria-hidden className="size-2 rounded-full bg-accent" />
            Open to software engineering internships
          </p>

          <p
            className="hero-rise font-display text-[13px] font-semibold tracking-[0.22em] uppercase"
            style={rise(1)}
          >
            Swastik Jha
          </p>

          <h1
            id="hero-title"
            className="hero-rise font-display mt-5 max-w-[16ch] text-[clamp(2.7rem,6vw,5.6rem)] leading-[0.97] font-bold tracking-[-0.045em] text-balance"
            style={rise(2)}
          >
            {site.headline}
          </h1>

          <p
            className="hero-rise mt-8 max-w-[34rem] text-lg leading-relaxed text-muted text-pretty md:text-xl"
            style={rise(3)}
          >
            {site.description}
          </p>

          <div className="hero-rise mt-10 flex flex-wrap items-center gap-3" style={rise(4)}>
            <a
              href="#projects"
              className="group inline-flex h-12 items-center gap-2.5 bg-accent px-6 text-[15px] font-medium text-accent-foreground transition-[filter,transform] hover:brightness-110 active:translate-y-px"
            >
              Explore My Work
              <ArrowDown
                className="size-4 transition-transform duration-300 group-hover:translate-y-0.5 motion-reduce:transition-none"
                aria-hidden
              />
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2.5 border border-border-strong bg-surface px-6 text-[15px] font-medium transition-colors hover:border-foreground"
            >
              <IconBrandGithub className="size-[18px]" stroke={1.6} aria-hidden />
              GitHub
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="hero-rise lg:col-span-4" style={rise(3)}>
          <ProfilePortrait />
        </div>
      </div>
    </section>
  );
}
