import { IconBrandGithub, IconBrandLinkedin, IconMail } from "@tabler/icons-react";
import { navItems, site } from "@/lib/site";

const year = new Date().getFullYear();

const contactLinks = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, Icon: IconMail, external: false },
  { label: "LinkedIn", value: "swastik-jha-2779a7314", href: site.linkedin, Icon: IconBrandLinkedin, external: true },
  { label: "GitHub", value: "swastikjha008-jpg", href: site.github, Icon: IconBrandGithub, external: true },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-12 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:py-16">
        <div className="lg:col-span-5">
          <p className="font-display text-2xl font-bold tracking-tight">{site.name}</p>
          <p className="mt-3 max-w-[22rem] text-[15px] leading-relaxed text-muted">
            {site.title}. Cloud infrastructure, AI-powered products and decentralized technologies.
          </p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3">
          <ul className="space-y-3 text-[15px]">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-muted transition-colors hover:text-foreground">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="space-y-4 lg:col-span-4">
          {contactLinks.map(({ label, value, href, Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                aria-label={external ? `${label}: ${value} (opens in a new tab)` : `${label}: ${value}`}
                className="group inline-flex items-center gap-3 text-[15px] transition-colors hover:text-accent"
              >
                <Icon className="size-[18px] shrink-0" stroke={1.6} aria-hidden />
                <span className="w-16 text-muted group-hover:text-accent">{label}</span>
                <span className="font-medium break-all">{value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-5 py-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p>Designed and built with Next.js, Tailwind CSS and Motion.</p>
        </div>
      </div>
    </footer>
  );
}
