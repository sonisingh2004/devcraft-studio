import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "dark" | "link";
type Size = "sm" | "md" | "lg" | "xl";

/*
 * primary   Navy on light surfaces, ivory on dark surfaces (via --action-* tokens)
 * secondary Transparent with a defined border; adapts to the surface
 * ghost     Text-weight action with a subtle hover fill
 * dark      Always ivory with navy text, for use over imagery or any surface
 * link      Inline text link with an underline, no box
 */
const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-action text-action-fg border border-action hover:bg-action-hover hover:border-action-hover",
  secondary:
    "bg-transparent text-ink border border-border-strong hover:border-ink hover:bg-subtle",
  ghost:
    "bg-transparent text-ink border border-transparent hover:bg-subtle",
  dark:
    "bg-ivory text-navy border border-ivory hover:bg-ivory-deep hover:border-ivory-deep",
  link:
    "bg-transparent text-ink border border-transparent underline decoration-accent/40 decoration-1 underline-offset-[6px] hover:decoration-accent",
};

const SIZE_CLASSES: Record<Size, string> = {
  sm: "h-10 px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[15px]",
  xl: "h-14 px-7 text-base",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2 rounded-md font-medium tracking-[-0.01em] whitespace-nowrap cursor-pointer select-none transition-[color,background-color,border-color,text-decoration-color,transform] duration-150 ease-brand focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-focus active:translate-y-px disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-45 disabled:active:translate-y-0";

function sizeFor(variant: Variant, size: Size) {
  return variant === "link" ? "" : SIZE_CLASSES[size];
}

interface ButtonLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  href: string;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${sizeFor(variant, size)} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${sizeFor(variant, size)} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
