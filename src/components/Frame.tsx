"use client";

import { Picture } from "./Picture";
import { useLightbox } from "./Lightbox";
import { useInView } from "@/hooks/useInView";
import type { Photo } from "@/lib/photos";
import { isPortrait } from "@/lib/photos";

export function Frame({
  photo,
  sizes,
  priority,
  showCaption = true,
}: {
  photo: Photo;
  sizes: string;
  priority?: boolean;
  variant?: "auto" | "portrait" | "wide" | "ultrawide";
  showCaption?: boolean;
}) {
  const { open } = useLightbox();
  const ref = useInView<HTMLElement>();
  const land = !isPortrait(photo);

  return (
    <figure className={`shot reveal ${land ? "land" : "port"}`} ref={ref}>
      <div className="frame">
        <button
          type="button"
          className="pic-btn"
          onClick={() => open(photo.id)}
          aria-label={`Mở ảnh: ${photo.alt}`}
        >
          <Picture photo={photo} sizes={sizes} priority={priority} />
        </button>
      </div>
      {showCaption ? (
        <figcaption className="caption">
          <em>{photo.caption}</em>
          <span>{photo.place}</span>
        </figcaption>
      ) : null}
    </figure>
  );
}
