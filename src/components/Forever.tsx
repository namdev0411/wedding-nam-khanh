"use client";

import { CoupleNames } from "./CoupleNames";
import { HyMark } from "./HyMark";
import { site } from "@/config";
import { photoById } from "@/lib/photos";
import { Picture } from "./Picture";
import { useLightbox } from "./Lightbox";

const rings = photoById["21-rings"];

export function Forever() {
  const { open } = useLightbox();
  return (
    <section className="forever" id="mai">
      <button
        type="button"
        className="forever-media pic-btn"
        onClick={() => open(rings.id)}
        aria-label={`Mở ảnh: ${rings.alt}`}
      >
        <Picture photo={rings} sizes="100vw" fit="cover" />
        <span className="forever-veil" />
      </button>
      <div className="forever-copy">
        <HyMark className="hy-seal" />
        <p className="kicker">Mãi mãi bắt đầu</p>
        <h2 className="hero-names">
          <CoupleNames />
        </h2>
        <p className="hero-tag">{site.foreverLine}</p>
      </div>
    </section>
  );
}
