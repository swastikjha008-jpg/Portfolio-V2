"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

type View = "interface" | "flow";

/** Project preview. Projects with an architecture diagram get an Interface / System flow switch. */
export function ProjectMedia({ project, priority = false }: { project: Project; priority?: boolean }) {
  const [view, setView] = useState<View>("interface");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { flow } = project;

  const current =
    view === "flow" && flow
      ? { src: flow.src, alt: flow.alt, width: flow.width, height: flow.height }
      : { src: project.image, alt: project.imageAlt, width: 1280, height: 800 };

  const tabs: { id: View; label: string }[] = [
    { id: "interface", label: "Interface" },
    { id: "flow", label: "System flow" },
  ];

  return (
    <>
      <div
        className={cn(
          "relative aspect-[16/10] overflow-hidden border-b border-border",
          view === "flow" ? "bg-white" : "bg-[#0d0d0f]",
        )}
        id={flow ? `${project.slug}-panel` : undefined}
        role={flow ? "tabpanel" : undefined}
      >
        <Image
          key={current.src}
          src={current.src}
          alt={current.alt}
          fill
          priority={priority && view === "interface"}
          sizes="(min-width: 1024px) 640px, (min-width: 640px) 90vw, 100vw"
          className={cn(
            "transition-transform duration-700 ease-out motion-reduce:transition-none",
            view === "flow"
              ? "object-contain p-2"
              : "object-cover group-hover:scale-[1.025]",
          )}
        />
      </div>

      {flow && (
        <div className="flex items-center justify-between border-b border-border bg-background px-3 sm:px-4">
          <div role="tablist" aria-label={`${project.name} views`} className="flex">
            {tabs.map((tab) => {
              const selected = view === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${project.slug}-panel`}
                  onClick={() => setView(tab.id)}
                  className={cn(
                    "relative min-h-11 px-3 text-[13px] font-medium transition-colors",
                    selected ? "text-foreground" : "text-muted hover:text-foreground",
                  )}
                >
                  {tab.label}
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-3 -bottom-px h-0.5 bg-accent transition-opacity",
                      selected ? "opacity-100" : "opacity-0",
                    )}
                  />
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.showModal()}
            className="inline-flex min-h-11 items-center gap-1.5 px-2 text-[13px] text-muted transition-colors hover:text-foreground"
          >
            <Maximize2 className="size-3.5" aria-hidden />
            Expand
            <span className="sr-only">{view === "flow" ? "system flow diagram" : "interface preview"}</span>
          </button>
        </div>
      )}

      {flow && (
        <dialog
          ref={dialogRef}
          aria-label={`${project.name} ${view === "flow" ? "system flow" : "interface"}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) dialogRef.current?.close();
          }}
          className="m-auto max-h-[92svh] w-[min(94vw,1280px)] overflow-auto border border-border bg-surface p-0 text-foreground backdrop:bg-black/70"
        >
          <div className="sticky top-0 z-10 flex justify-end bg-surface/95 p-2">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close"
              className="inline-flex size-10 items-center justify-center rounded-full hover:bg-foreground/[0.07]"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>
          <Image
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            sizes="94vw"
            className={cn("h-auto w-full", view === "flow" && "bg-white")}
          />
        </dialog>
      )}
    </>
  );
}
