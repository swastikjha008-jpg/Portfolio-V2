"use client";

import { useRef } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

export function ProjectMedia({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { flow } = project;

  const current = flow
    ? {
        src: flow.src,
        alt: flow.alt,
        width: flow.width,
        height: flow.height,
      }
    : {
        src: project.image,
        alt: project.imageAlt,
        width: 1280,
        height: 800,
      };

  return (
    <>
      <div
        className={cn(
          "relative aspect-[16/10] overflow-hidden border-b border-border",
          flow ? "bg-white" : "bg-[#0d0d0f]",
        )}
      >
        <Image
          src={current.src}
          alt={current.alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 640px, (min-width: 640px) 90vw, 100vw"
          className={cn(
            "transition-transform duration-700 ease-out motion-reduce:transition-none",
            flow
              ? "object-contain p-2"
              : "object-cover group-hover:scale-[1.025]",
          )}
        />
      </div>

      {flow && (
        <div className="flex items-center justify-between border-b border-border bg-background px-3 sm:px-4">
          <span className="px-3 text-[13px] font-medium text-foreground">
            System flow
          </span>

          <button
            type="button"
            onClick={() => dialogRef.current?.showModal()}
            className="inline-flex min-h-11 items-center gap-1.5 px-2 text-[13px] text-muted transition-colors hover:text-foreground"
          >
            <Maximize2 className="size-3.5" aria-hidden />
            Expand
          </button>
        </div>
      )}

      {flow && (
        <dialog
          ref={dialogRef}
          aria-label={`${project.name} system flow`}
          onClick={(event) => {
            if (event.target === event.currentTarget)
              dialogRef.current?.close();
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
            className="h-auto w-full bg-white"
          />
        </dialog>
      )}
    </>
  );
}
