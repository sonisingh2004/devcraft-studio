import type { ReactNode } from "react";

type Tone = "light" | "dark";

interface SectionProps {
  children: ReactNode;
  tone?: Tone;
  tight?: boolean;
  className?: string;
  id?: string;
  as?: "section" | "div";
}

const TONE_CLASSES: Record<Tone, string> = {
  light: "theme-light bg-canvas text-ink-secondary",
  dark: "theme-dark bg-canvas text-ink-secondary",
};

export function Section({
  children,
  tone = "light",
  tight = false,
  className = "",
  id,
  as: Component = "section",
}: SectionProps) {
  return (
    <Component
      id={id}
      className={`${TONE_CLASSES[tone]} ${tight ? "section-space-tight" : "section-space"} ${className}`}
    >
      {children}
    </Component>
  );
}
