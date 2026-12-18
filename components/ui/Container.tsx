import type { ReactNode } from "react";

type ContainerSize = "content" | "narrow";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "footer";
  size?: ContainerSize;
}

const SIZE_CLASSES: Record<ContainerSize, string> = {
  content: "max-w-[var(--container-content)]",
  narrow: "max-w-[var(--container-narrow)]",
};

export function Container({
  children,
  className = "",
  as: Component = "div",
  size = "content",
}: ContainerProps) {
  return (
    <Component
      className={`mx-auto w-full px-6 sm:px-8 lg:px-10 ${SIZE_CLASSES[size]} ${className}`}
    >
      {children}
    </Component>
  );
}
