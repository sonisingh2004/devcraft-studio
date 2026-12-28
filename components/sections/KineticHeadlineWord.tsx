"use client";

import { useEffect, useState } from "react";

const WORDS = ["websites.", "web apps.", "software."] as const;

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
    <span className="inline-grid overflow-hidden align-bottom text-left pb-[0.08em] -mb-[0.08em]">
      {/* Invisible sizer using the widest word so surrounding text never shifts */}
      <span
        aria-hidden="true"
        className="serif-accent invisible col-start-1 row-start-1 select-none text-[1.12em] leading-[0.9]"
      >
        web apps.
      </span>
      <span
        key={WORDS[index]}
        className="kinetic-word-in serif-accent col-start-1 row-start-1 inline-block text-[1.12em] leading-[0.9] text-[#d68666]"
      >
        {WORDS[index]}
      </span>
    </span>
  );
}
