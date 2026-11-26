"use client";

import { useMemo, useState } from "react";
import { Keyboard, KeyboardProvider, type KeyLegend } from "@/components/ui/keyboard";
import {
  categories,
  technologies,
  technologyByCode,
  type CategoryId,
} from "@/lib/technologies";
import { CategoryLegend, TechnologyDetail } from "./technology-detail";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function TechStackSection() {
  const [selectedCode, setSelectedCode] = useState<string | null>(null);

  const legends = useMemo(() => {
    const map: Record<string, KeyLegend> = {};
    for (const tech of technologies) {
      map[tech.code] = {
        name: tech.name,
        legend: tech.legend,
        category: tech.category,
        categoryLabel: categories[tech.category].label,
        kind: tech.kind,
        icon: tech.icon,
        hint: tech.code.replace(/^Key|^Digit/, ""),
      };
    }
    return map;
  }, []);

  const counts = useMemo(() => {
    const result = { frontend: 0, backend: 0, ai: 0, web3: 0, infrastructure: 0 } as Record<CategoryId, number>;
    for (const tech of technologies) result[tech.category] += 1;
    return result;
  }, []);

  const selected = selectedCode ? (technologyByCode.get(selectedCode) ?? null) : null;

  const handleSelect = (code: string) => {
    if (technologyByCode.has(code)) setSelectedCode(code);
  };

  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-title"
      className="border-y border-border bg-surface py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHeading
          id="tech-title"
          title="My Technical Toolkit"
          description="The tools and technologies behind the things I build."
        />

        <KeyboardProvider onKeyPress={handleSelect}>
          <a
            href="#contact"
            className="sr-only focus:not-sr-only focus:mt-6 focus:inline-block focus:underline"
          >
            Skip the technology keyboard
          </a>

          <Reveal className="mt-14 lg:mt-20">
            <div
              className="kbd-scroll -mx-5 overflow-x-auto px-5 pt-14 pb-8 sm:-mx-8 sm:px-8"
              tabIndex={-1}
            >
              <Keyboard legends={legends} selectedCode={selectedCode} onSelect={handleSelect} />
            </div>
            <p className="mt-2 text-sm text-muted">
              <span className="md:hidden">Swipe the keyboard sideways. Tap any colored key.</span>
              <span className="hidden md:inline">
                Click a key, or just start typing. Your physical keyboard works too.
              </span>
            </p>
          </Reveal>
        </KeyboardProvider>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <TechnologyDetail technology={selected} />
          </div>
          <div className="lg:col-span-4">
            <CategoryLegend counts={counts} />
          </div>
        </div>
      </div>
    </section>
  );
}
