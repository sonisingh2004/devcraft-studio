import Image from "next/image";

interface ProjectPreviewProps {
  src: string;
  alt: string;
  priority?: boolean;
  aspectClass?: string;
  sizes?: string;
  /** Wrap the screenshot in a browser-style window frame */
  framed?: boolean;
  /** Address shown in the browser frame's address bar */
  frameLabel?: string;
  className?: string;
}

export function ProjectPreview({
  src,
  alt,
  priority = false,
  aspectClass = "aspect-[19/10]",
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1280px",
  framed = false,
  frameLabel,
  className = "",
}: ProjectPreviewProps) {
  const media = (
    <div
      className={`relative w-full overflow-hidden bg-subtle ${aspectClass} ${
        framed ? "" : "rounded-[4px] border border-border"
      }`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        unoptimized
        sizes={sizes}
        className="object-cover object-top transition-transform duration-500 ease-brand group-hover:scale-[1.02]"
      />
    </div>
  );

  if (!framed) {
    return <div className={className}>{media}</div>;
  }

  return (
    <div
      className={`overflow-hidden rounded-[8px] border border-navy-line bg-navy-deep shadow-frame ${className}`}
    >
      <div
        aria-hidden="true"
        className="relative flex items-center gap-1.5 border-b border-white/10 bg-navy-deep px-3.5 py-2.5 sm:px-4"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        {frameLabel ? (
          <span className="absolute left-1/2 max-w-[62%] -translate-x-1/2 truncate rounded-sm bg-white/[0.06] px-3 py-0.5 font-sans text-[11px] leading-[1.5] tracking-[0.01em] text-slate-muted">
            {frameLabel}
          </span>
        ) : null}
      </div>
      {media}
    </div>
  );
}
