"use client";

import { chapters } from "@/lib/chapters";
import { isPortrait } from "@/lib/photos";
import { Frame } from "./Frame";
import { useInView } from "@/hooks/useInView";

function Head({
  id,
  kicker,
  title,
  lead,
}: {
  id: string;
  kicker: string;
  title: string;
  lead: string;
}) {
  const ref = useInView<HTMLDivElement>();
  return (
    <div className="chapter-head reveal" ref={ref}>
      <p className="kicker">{kicker}</p>
      <h2 className="chapter-title" id={id}>
        {title}
      </h2>
      <p className="chapter-lead">{lead}</p>
    </div>
  );
}

export function Story() {
  return (
    <div>
      {chapters.map((chapter) => {
        const sizes =
          chapter.layout === "full" ? "100vw" : "(max-width: 720px) 88vw, 46vw";
        const many = chapter.photos.length > 2;
        const mixed =
          many &&
          chapter.photos.some((p) => isPortrait(p)) &&
          chapter.photos.some((p) => !isPortrait(p));
        const landHeavy = chapter.photos.every((p) => !isPortrait(p));

        return (
          <section className="chapter" key={chapter.id} aria-labelledby={chapter.id}>
            <Head
              id={chapter.id}
              kicker={chapter.kicker}
              title={chapter.title}
              lead={chapter.lead}
            />
            {chapter.layout === "split" ? (
              <div className="split">
                {chapter.photos.map((photo) => (
                  <Frame key={photo.id} photo={photo} sizes={sizes} showCaption />
                ))}
              </div>
            ) : mixed ? (
              <div className="stack">
                {chapter.photos.map((photo) => (
                  <Frame key={photo.id} photo={photo} sizes="92vw" showCaption />
                ))}
              </div>
            ) : many ? (
              <div className={`strip ${landHeavy ? "land" : ""}`}>
                {chapter.photos.map((photo) => (
                  <Frame key={photo.id} photo={photo} sizes="82vw" showCaption />
                ))}
              </div>
            ) : (
              <div className="stack">
                {chapter.photos.map((photo) => (
                  <Frame key={photo.id} photo={photo} sizes={sizes} />
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
