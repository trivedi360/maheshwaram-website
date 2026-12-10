import Image from "next/image";

export function PropertyPhoto({
  photo,
  sizes,
  className,
  priority = false,
}: {
  photo: { src: string; alt: string };
  sizes: string;
  className: string;
  priority?: boolean;
}) {
  return (
    <div className={`property-photo ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        sizes={sizes}
        fill
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
      />
    </div>
  );
}
