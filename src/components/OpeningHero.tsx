"use client";

import { useEffect, useState } from "react";
import { CoupleNames } from "./CoupleNames";
import { site } from "@/config";
import { photoById } from "@/lib/photos";
import { Picture } from "./Picture";
import { useLightbox } from "./Lightbox";
import { useCinematicScroll } from "@/hooks/useCinematicScroll";

const hero = photoById["01-lanterns-non-la"];

export function OpeningHero() {
  const { open } = useLightbox();
  const [gone, setGone] = useState(false);
  const heroRef = useCinematicScroll<HTMLElement>();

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
    const t = window.setTimeout(() => setGone(true), 2200);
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
    <section className="hero" id="truyen" aria-label="Mở đầu" ref={heroRef}>
      <button
        type="button"
        className="hero-media pic-btn"
        onClick={() => open(hero.id)}
        aria-label={`Mở ảnh: ${hero.alt}`}
      >
        <Picture photo={hero} sizes="100vw" priority fit="cover" />
        <span className="hero-veil" />
        <span className="hero-lanterns" aria-hidden="true" />
      </button>

      <div className={`title-card ${gone ? "is-gone" : ""}`} aria-hidden={gone}>
        <p className="kicker">Một lời mời</p>
        <h1 className="hero-names title-names">
          <CoupleNames />
        </h1>
        <p className="hero-tag">{site.tagline}</p>
        <button type="button" className="opening-skip" onClick={() => setGone(true)}>
          Vào chuyện
        </button>
      </div>

      <div className={`hero-copy ${gone ? "is-in" : ""}`}>
        <p className="kicker">Lanterns · Sakura</p>
        <h2 className="hero-names">
          <CoupleNames />
        </h2>
        <p className="hero-tag">{site.tagline}</p>
        <p className="hero-open">{site.openingLine}</p>
        <div className="scroll-hint">Kéo nhẹ</div>
      </div>
    </section>
  );
}
