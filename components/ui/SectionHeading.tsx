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
          <p className="type-eyebrow mb-3">{eyebrow}</p>
          <h2 className="type-h2">{title}</h2>
        </div>
        {description ? (
          <div className="lg:col-span-5">
            <p className="type-body max-w-xl">{description}</p>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className={`max-w-2xl ${className}`}>
      <p className="type-eyebrow mb-3">{eyebrow}</p>
      <h2 className="type-h2">{title}</h2>
      {description ? (
        <p className="type-lead mt-4">{description}</p>
      ) : null}
    </div>
  );
}
