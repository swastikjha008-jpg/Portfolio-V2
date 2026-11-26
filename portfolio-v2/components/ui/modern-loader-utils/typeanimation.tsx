"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Speed = "slow" | "medium" | "fast" | number;

interface TypeAnimationProps {
  words: string[];
  typingSpeed?: Speed;
  deletingSpeed?: Speed;
  /** How long a finished word stays on screen, in ms. */
  pauseDuration?: number;
  className?: string;
}

const speedToMs = (speed: Speed): number => {
  if (typeof speed === "number") return speed;
  return speed === "slow" ? 90 : speed === "medium" ? 55 : 28;
};

/** Types each word, pauses, deletes it, then moves on to the next. */
const TypeAnimation: React.FC<TypeAnimationProps> = ({
  words,
  typingSpeed = "medium",
  deletingSpeed = "fast",
  pauseDuration = 1500,
  className,
}) => {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (words.length === 0) return;
    const word = words[wordIndex % words.length];

    let delay: number;
    let step: () => void;

    if (!deleting && text === word) {
      delay = pauseDuration;
      step = () => setDeleting(true);
    } else if (deleting && text === "") {
      delay = 250;
      step = () => {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      };
    } else if (deleting) {
      delay = speedToMs(deletingSpeed) / 2;
      step = () => setText(word.slice(0, text.length - 1));
    } else {
      delay = speedToMs(typingSpeed);
      step = () => setText(word.slice(0, text.length + 1));
    }

    const timer = setTimeout(step, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, wordIndex, words, typingSpeed, deletingSpeed, pauseDuration]);

  return (
    <span className={cn("inline-block min-h-[1em]", className)}>
      {text}
      <span aria-hidden className="ml-px inline-block w-[1ch] animate-pulse">
        |
      </span>
    </span>
  );
};

export default TypeAnimation;
