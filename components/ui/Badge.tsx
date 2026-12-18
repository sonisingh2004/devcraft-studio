import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "neutral" | "accent" | "outline";
  className?: string;
}

const VARIANT_STYLES = {
  neutral: "bg-subtle text-ink-secondary border border-border",
  accent: "bg-accent-soft text-accent border border-accent/15",
  outline: "bg-surface text-ink-secondary border border-border-strong",
};

export function Badge({
  children,
  variant = "neutral",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-[3px] px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.02em] ${VARIANT_STYLES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
