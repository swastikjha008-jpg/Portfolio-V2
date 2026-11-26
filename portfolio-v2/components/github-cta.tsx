import { IconBrandGithub } from "@tabler/icons-react";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";

export function GitHubCTA() {
  return (
    <div className="mt-20 grid grid-cols-1 items-center gap-8 border-y border-border py-10 lg:mt-28 lg:grid-cols-12 lg:gap-10 lg:py-12">
      <p className="font-display text-2xl leading-snug font-semibold tracking-[-0.02em] text-balance sm:text-3xl lg:col-span-7">
        More projects, experiments and Web3 practice live on my GitHub.
      </p>
      <div className="lg:col-span-5 lg:justify-self-end">
        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex h-14 items-center gap-3 bg-foreground px-7 text-base font-medium text-background transition-[filter,transform] hover:brightness-125 active:translate-y-px"
        >
          <IconBrandGithub className="size-5" stroke={1.6} aria-hidden />
          Explore More on GitHub
          <ArrowRight
            className="size-[18px] transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
            aria-hidden
          />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
