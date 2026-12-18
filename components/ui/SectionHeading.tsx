interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "split";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  if (align === "split") {
    return (
      <div
        className={`grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end ${className}`}
      >
        <div className="lg:col-span-7">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
            {eyebrow}
          </p>
          <h2 className="font-serif text-3xl font-normal leading-[1.12] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.75rem]">
            {title}
          </h2>
        </div>
        {description ? (
          <div className="lg:col-span-5">
            <p className="max-w-xl text-base leading-[1.65] text-ink-secondary">
              {description}
            </p>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className={`max-w-2xl ${className}`}>
      <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-accent">
        {eyebrow}
      </p>
      <h2 className="font-serif text-3xl font-normal leading-[1.12] tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-[1.65] text-ink-secondary sm:text-[17px]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
