import type { ReactNode } from "react";

type SectionHeadingProps = {
  id: string;
  title: ReactNode;
  description?: ReactNode;
};

/** Swiss-style heading: hairline rule, oversized title left, quiet description right. */
export function SectionHeading({ id, title, description }: SectionHeadingProps) {
  return (
    <div className="border-t border-foreground pt-6 lg:pt-8">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
        <h2
          id={id}
          className="font-display text-[clamp(2.4rem,5.4vw,4.75rem)] leading-[1] font-bold tracking-[-0.04em] text-balance lg:col-span-8"
        >
          {title}
        </h2>
        {description && (
          <p className="max-w-[26rem] text-base leading-relaxed text-muted text-pretty lg:col-span-4 lg:justify-self-end">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
