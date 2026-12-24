"use client";

import { useEffect, useState } from "react";

const WORDS = ["reality.", "products.", "platforms."] as const;

export function KineticHeadlineWord() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % WORDS.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
      <span
        key={WORDS[index]}
        className="kinetic-word-in serif-accent inline-block text-[1em] leading-[0.9] text-[#d68666]"
      >
        {WORDS[index]}
      </span>
    </span>
  );
}
