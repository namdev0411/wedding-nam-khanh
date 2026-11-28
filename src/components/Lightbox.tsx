"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { photos, type Photo } from "@/lib/photos";

type Ctx = {
  open: (id: string) => void;
};

const LightboxCtx = createContext<Ctx | null>(null);

export function useLightbox() {
  const ctx = useContext(LightboxCtx);
  if (!ctx) throw new Error("Lightbox missing");
  return ctx;
}

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [index, setIndex] = useState<number | null>(null);
  const photo: Photo | null = index === null ? null : photos[index];

  const open = useCallback((id: string) => {
    const i = photos.findIndex((p) => p.id === id);
    if (i >= 0) setIndex(i);
  }, []);

  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(() => {
    setIndex((i) => (i === null ? i : (i + photos.length - 1) % photos.length));
  }, []);
  const next = useCallback(() => {
    setIndex((i) => (i === null ? i : (i + 1) % photos.length));
  }, []);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.body.style.overflow = "hidden";
    document.body.classList.add("lb-open");
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("lb-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, prev, next]);

  const value = useMemo(() => ({ open }), [open]);

  return (
    <LightboxCtx.Provider value={value}>
      {children}
      {photo ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={photo.alt}>
          <div className="lightbox-bar">
            <span className="kicker">
              {String((index ?? 0) + 1).padStart(2, "0")} / {photos.length}
            </span>
            <button type="button" onClick={close} aria-label="Đóng">
              ×
            </button>
          </div>
          <div
            className="lightbox-stage"
            onClick={close}
            onPointerUp={(e) => {
              const x = e.clientX;
              const w = window.innerWidth;
              if (x < w * 0.28) {
                e.stopPropagation();
                prev();
              } else if (x > w * 0.72) {
                e.stopPropagation();
                next();
              }
            }}
          >
            <img
              src={photo.srcLg}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              onClick={(e) => e.stopPropagation()}
            />
          </div>
          <p className="lightbox-cap">{photo.caption}</p>
          <div className="lightbox-bar">
            <button type="button" onClick={prev} aria-label="Ảnh trước">
              ‹
            </button>
            <span>{photo.place}</span>
            <button type="button" onClick={next} aria-label="Ảnh sau">
              ›
            </button>
          </div>
        </div>
      ) : null}
    </LightboxCtx.Provider>
  );
}
