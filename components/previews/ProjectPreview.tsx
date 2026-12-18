import Image from "next/image";

interface ProjectPreviewProps {
  src: string;
  alt: string;
  priority?: boolean;
  aspectClass?: string;
}

export function ProjectPreview({
  src,
  alt,
  priority = false,
  aspectClass = "aspect-[16/10]",
}: ProjectPreviewProps) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-[4px] bg-subtle ${aspectClass}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 800px"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
      />
    </div>
  );
}
