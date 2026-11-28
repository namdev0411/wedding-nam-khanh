"use client";

import { photos } from "@/lib/photos";
import { Picture } from "./Picture";
import { useLightbox } from "./Lightbox";
import { useInView } from "@/hooks/useInView";

const FULL = new Set([
  "01-lanterns-non-la",
  "06-peach-orchard-looking",
  "13-ryokan-mirror-yukata",
  "18-sakura-street",
  "20-night-city-view",
  "21-rings",
]);

function Tile({ id, index }: { id: string; index: number }) {
  const photo = photos.find((p) => p.id === id)!;
  const { open } = useLightbox();
  const ref = useInView<HTMLElement>();
  const full = FULL.has(photo.id);
  return (
    <article className={`reel-item reveal ${full ? "full" : ""}`} ref={ref}>
      <button
        type="button"
        className="pic-btn"
        onClick={() => open(photo.id)}
        aria-label={`Mở ảnh: ${photo.alt}`}
      >
        <Picture
          photo={photo}
          sizes={full ? "100vw" : "(max-width: 720px) 50vw, 33vw"}
          fit="cover"
        />
        <span className="reel-index">{String(index + 1).padStart(2, "0")}</span>
      </button>
    </article>
  );
}

export function Gallery() {
  return (
    <section className="gallery" id="anh">
      <header className="gallery-head">
        <p className="kicker">21 khoảnh khắc</p>
        <h2 className="lede">Không sắp theo ngày. Sắp theo nhịp tim.</h2>
      </header>
      <div className="reel">
        {photos.map((photo, index) => (
          <Tile key={photo.id} id={photo.id} index={index} />
        ))}
      </div>
    </section>
  );
}
