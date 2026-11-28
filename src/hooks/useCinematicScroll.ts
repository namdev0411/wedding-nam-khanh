"use client";

import { useEffect, useRef } from "react";

export function useCinematicScroll<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const media = el.querySelector<HTMLElement>(".hero-media img");
    const copy = el.querySelector<HTMLElement>(".hero-copy");
    const veil = el.querySelector<HTMLElement>(".hero-veil");

    let ticking = false;
    const apply = () => {
      ticking = false;
      const rect = el.getBoundingClientRect();
      const h = el.offsetHeight || 1;
      const p = Math.min(1, Math.max(0, -rect.top / h));
      if (media) {
        media.style.transform = `scale(${1.12 - p * 0.06}) translate3d(0, ${p * 14}%, 0)`;
      }
      if (copy) {
        copy.style.opacity = String(Math.max(0, 1 - p * 1.35));
        copy.style.transform = `translate3d(0, ${p * -28}px, 0)`;
      }
      if (veil) {
        veil.style.opacity = String(0.92 + p * 0.2);
      }
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return ref;
}
