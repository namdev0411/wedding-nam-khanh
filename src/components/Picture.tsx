import type { Photo } from "@/lib/photos";

type Props = {
  photo: Photo;
  sizes: string;
  priority?: boolean;
  fit?: "cover" | "contain";
  className?: string;
};

export function Picture({ photo, sizes, priority, fit = "cover", className }: Props) {
  return (
    <div
      className={`pic ${className ?? ""}`}
      style={{
        backgroundImage: `url(${photo.blurDataUrl})`,
        aspectRatio: `${photo.width} / ${photo.height}`,
      }}
    >
      <img
        src={photo.src}
        srcSet={`${photo.srcSm} 720w, ${photo.src} 1440w, ${photo.srcLg} 1920w`}
        sizes={sizes}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "low"}
        style={{
          objectFit: fit,
          objectPosition: photo.objectPosition,
        }}
      />
    </div>
  );
}
