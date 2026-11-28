"use client";

import type { ReactNode } from "react";
import type { Photo } from "@/lib/photos";
import { Picture } from "./Picture";
import { useLightbox } from "./Lightbox";
import { useInView } from "@/hooks/useInView";

export function Still({
  photo,
  sizes,
  priority,
  children,
  caption,
}: {
  photo: Photo;
  sizes: string;
  priority?: boolean;
  children?: ReactNode;
  caption?: boolean;
}) {
  const { open } = useLightbox();
  const ref = useInView<HTMLElement>(false);

  return (
    <figure className="still reveal" ref={ref}>
      <button
        type="button"
        className="still-media pic-btn"
        onClick={() => open(photo.id)}
        aria-label={`Mở ảnh: ${photo.alt}`}
      >
        <Picture photo={photo} sizes={sizes} priority={priority} fit="cover" />
        <span className="still-shade" />
      </button>
      {(children || caption) && (
        <figcaption className="still-copy">
          {children}
          {caption ? <em>{photo.caption}</em> : null}
        </figcaption>
      )}
    </figure>
  );
}
