"use client";

import { useEffect, useRef } from "react";

export function HeroAmbientBackdrop() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const spotlight = spotlightRef.current;
    const section = container?.parentElement;
    if (!container || !spotlight || !section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (prefersReduced || !hasFinePointer) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    const updatePosition = () => {
      rafId = 0;
      spotlight.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      spotlight.style.opacity = "1";
      if (!rafId) rafId = window.requestAnimationFrame(updatePosition);
    };

    const onPointerLeave = () => {
      spotlight.style.opacity = "0";
    };

    section.addEventListener("pointermove", onPointerMove, { passive: true });
    section.addEventListener("pointerleave", onPointerLeave);

    return () => {
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-[14%] top-0 overflow-hidden bg-gradient-to-b from-[#14283b] to-[#0f2030] sm:bottom-[19%] lg:bottom-[23%]"
    >
      {/* Dual-tone ambient glow: cool steel-blue + warm terracotta */}
      <div className="hero-glow-drift absolute -top-20 left-1/4 h-[520px] w-[740px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(72,130,184,0.34),transparent_65%)] blur-2xl will-change-transform" />
      <div className="hero-glow-drift-reverse absolute right-[6%] top-[10%] h-[460px] w-[620px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(214,134,102,0.22),transparent_65%)] blur-2xl will-change-transform" />

      {/* Cursor-following spotlight that illuminates the hero grid */}
      <div
        ref={spotlightRef}
        className="absolute -left-[220px] -top-[220px] h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(214,134,102,0.16)_0%,rgba(92,150,204,0.12)_38%,transparent_70%)] opacity-0 blur-xl transition-opacity duration-300 will-change-transform"
      />

      {/* Architectural grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(246,244,239,0.075) 1px, transparent 1px), linear-gradient(to bottom, rgba(246,244,239,0.075) 1px, transparent 1px)",
          backgroundSize: "96px 96px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 40%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 40%, black 30%, transparent 100%)",
        }}
      />
    </div>
  );
}
