"use client";

import { useEffect, useState } from "react";
import { site } from "@/config";
import { photoById } from "@/lib/photos";
import { Picture } from "./Picture";
import { useLightbox } from "./Lightbox";

const hero = photoById["01-lanterns-non-la"];

export function OpeningHero() {
  const { open } = useLightbox();
  const [gone, setGone] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("opening-on", !gone);
    return () => document.body.classList.remove("opening-on");
  }, [gone]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setGone(true);
      return;
    }
    const t = window.setTimeout(() => setGone(true), 2600);
    const skip = () => setGone(true);
    window.addEventListener("wheel", skip, { once: true, passive: true });
    window.addEventListener("touchstart", skip, { once: true, passive: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchstart", skip);
    };
  }, []);

  return (
    <>
      <div className={`opening ${gone ? "is-gone" : ""}`} aria-hidden={gone}>
        <div>
          <p className="kicker">Một lời mời</p>
          <h1 className="opening-names">
            {site.groom}
            <em>{site.ampersand}</em>
            {site.bride}
          </h1>
          <p className="opening-sub">{site.tagline}</p>
          <button type="button" className="opening-skip" onClick={() => setGone(true)}>
            Vào chuyện
          </button>
        </div>
      </div>

      <section className="hero" id="truyen" aria-label="Mở đầu">
        <button
          type="button"
          className="hero-media pic-btn"
          onClick={() => open(hero.id)}
          aria-label={`Mở ảnh: ${hero.alt}`}
        >
          <Picture photo={hero} sizes="100vw" priority fit="cover" />
          <span className="hero-veil" />
        </button>
        <div className="hero-copy">
          <p className="kicker">Nam · Khanh</p>
          <h2 className="hero-names">
            {site.groom}
            <em>{site.ampersand}</em>
            {site.bride}
          </h2>
          <p className="hero-tag">{site.tagline}</p>
          <p className="hero-open">{site.openingLine}</p>
          <div className="scroll-hint">Kéo nhẹ ↓</div>
        </div>
      </section>
    </>
  );
}
