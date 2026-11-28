"use client";

import { CoupleNames } from "./CoupleNames";
import { HyMark } from "./HyMark";
import { site } from "@/config";
import { photoById } from "@/lib/photos";
import { Picture } from "./Picture";
import { useLightbox } from "./Lightbox";
import { useCinematicScroll } from "@/hooks/useCinematicScroll";

const hero = photoById["01-lanterns-non-la"];

export function Entrance() {
  const { open } = useLightbox();
  const heroRef = useCinematicScroll<HTMLElement>();

  return (
    <section className="hero" id="vao" aria-label="Đại lễ" ref={heroRef}>
      <button
        type="button"
        className="hero-media pic-btn"
        onClick={() => open(hero.id)}
        aria-label={`Mở ảnh: ${hero.alt}`}
      >
        <Picture photo={hero} sizes="100vw" priority fit="cover" />
        <span className="hero-veil" />
      </button>
      <div className="hy-wash" aria-hidden="true">
        <HyMark className="hy-giant" />
      </div>
      <div className="hero-copy">
        <p className="kicker">Hỷ</p>
        <HyMark className="hy-seal" />
        <h1 className="hero-names">
          <CoupleNames />
        </h1>
        <p className="hero-tag">{site.tagline}</p>
        <p className="hero-open">
          {site.groomFull}
          <span className="dot">·</span>
          {site.brideFull}
        </p>
        <div className="scroll-hint">Kéo nhẹ</div>
      </div>
    </section>
  );
}
