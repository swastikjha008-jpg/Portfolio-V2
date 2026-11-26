"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import ModernLoader from "@/components/ui/modern-loader";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const MIN_VISIBLE_MS = 2800;
const MAX_VISIBLE_MS = 6000;
const FADE_MS = 500;

const words = [
  `${site.name}'s Portfolio`,
  "Loading selected work...",
  "Tuning the keyboard...",
  "Almost ready...",
];

const noopSubscribe = () => () => {};
// The inline script in <head> sets data-loader="skip" for repeat visits and reduced motion.
const getActive = () => document.documentElement.dataset.loader !== "skip";

/** First-visit splash that plays while the page finishes loading. */
export function SiteLoader() {
  const active = useSyncExternalStore(noopSubscribe, getActive, () => false);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";

    let minElapsed = false;
    let loaded = document.readyState === "complete";
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      try {
        sessionStorage.setItem("loader-seen", "1");
      } catch {
        /* ignore */
      }
      root.style.overflow = "";
      setLeaving(true);
      window.setTimeout(() => setGone(true), FADE_MS);
    };
    const check = () => {
      if (minElapsed && loaded) finish();
    };
    const onLoad = () => {
      loaded = true;
      check();
    };

    const minTimer = window.setTimeout(() => {
      minElapsed = true;
      check();
    }, MIN_VISIBLE_MS);
    const maxTimer = window.setTimeout(finish, MAX_VISIBLE_MS);
    if (!loaded) window.addEventListener("load", onLoad);

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      window.removeEventListener("load", onLoad);
      root.style.overflow = "";
    };
  }, [active]);

  if (gone) return null;

  return (
    <div
      id="site-loader"
      role="status"
      aria-live="polite"
      aria-hidden={leaving}
      className={cn(
        "fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background px-4 transition-opacity ease-out",
        leaving ? "pointer-events-none opacity-0" : "opacity-100",
      )}
      style={{ transitionDuration: `${FADE_MS}ms` }}
    >
      <span className="sr-only">Loading {site.name}&apos;s portfolio</span>
      {active && <ModernLoader words={words} />}
      <div className="mt-2 text-center" aria-hidden>
        <p className="font-display text-xl font-bold tracking-tight">{site.name}</p>
        <p className="mt-1 text-sm text-muted">{site.title}</p>
      </div>
    </div>
  );
}
