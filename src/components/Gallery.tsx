"use client";

import { photos } from "@/lib/photos";
import { Picture } from "./Picture";
import { useLightbox } from "./Lightbox";
import { useInView } from "@/hooks/useInView";

function Tile({ id }: { id: string }) {
  const photo = photos.find((p) => p.id === id)!;
  const { open } = useLightbox();
  const ref = useInView<HTMLElement>();
  return (
    <article className="mosaic-item reveal" ref={ref}>
      <button
        type="button"
        className="pic-btn"
        onClick={() => open(photo.id)}
        aria-label={`Mở ảnh: ${photo.alt}`}
      >
        <Picture photo={photo} sizes="(max-width: 720px) 48vw, 30vw" fit="contain" />
      </button>
    </article>
  );
}

export function Gallery() {
  return (
    <section className="gallery" id="anh">
      <p className="kicker">21 khoảnh khắc</p>
      <h2 className="lede" style={{ margin: "8px 0 22px" }}>
        Không sắp theo ngày. Sắp theo nhịp tim.
      </h2>
      <div className="mosaic">
        {photos.map((photo) => (
          <Tile key={photo.id} id={photo.id} />
        ))}
      </div>
    </section>
  );
}
