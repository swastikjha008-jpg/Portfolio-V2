import { IconBrandGithub, IconBrandLinkedin, IconMail } from "@tabler/icons-react";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "./reveal";

const links = [
  { label: "Email", href: `mailto:${site.email}`, Icon: IconMail, external: false },
  { label: "LinkedIn", href: site.linkedin, Icon: IconBrandLinkedin, external: true },
  { label: "GitHub", href: site.github, Icon: IconBrandGithub, external: true },
];

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="border-t border-foreground pt-6 lg:pt-8">
          <Reveal>
            <h2
              id="contact-title"
              className="font-display max-w-[16ch] text-[clamp(2.6rem,7vw,6.2rem)] leading-[0.98] font-bold tracking-[-0.045em] text-balance"
            >
              Have something interesting to build?
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-10">
            <p className="max-w-[28rem] text-lg leading-relaxed text-muted text-pretty lg:col-span-5">
              I&apos;m always interested in connecting with people building interesting things.
            </p>

            <ul className="min-w-0 lg:col-span-7">
              {links.map(({ label, href, Icon, external }) => (
                <li key={label} className="border-b border-border first:border-t">
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex min-h-16 items-center gap-4 py-4 transition-colors hover:text-accent"
                  >
                    <Icon className="size-5 shrink-0" stroke={1.6} aria-hidden />
                    <span className="w-24 shrink-0 text-sm text-muted group-hover:text-accent">{label}</span>
                    <span className="min-w-0 flex-1 truncate font-display text-lg font-medium tracking-tight sm:text-xl">
                      {label === "Email"
                        ? site.email
                        : href.replace(/^https:\/\/(www\.)?/, "")}
                    </span>
                    <ArrowUpRight
                      className="size-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                      aria-hidden
                    />
                    {external && <span className="sr-only">(opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
