"use client";

import { chapters } from "@/lib/chapters";
import { Frame } from "./Frame";
import { Still } from "./Still";

export function Story() {
  return (
    <div className="story" id="truyen">
      <header className="gallery-head">
        <p className="kicker">Câu chuyện</p>
        <h2 className="lede">Từ đèn lồng đến hai chiếc nhẫn.</h2>
      </header>
      {chapters.map((chapter) => {
        const [lead, ...rest] = chapter.photos;
        return (
          <section className="chapter" key={chapter.id} aria-labelledby={chapter.id}>
            <Still photo={lead} sizes="100vw">
              <p className="kicker">{chapter.kicker}</p>
              <h3 className="chapter-title" id={chapter.id}>
                {chapter.title}
              </h3>
              <p className="chapter-lead">{chapter.lead}</p>
            </Still>
            {rest.length === 1 ? (
              <Still photo={rest[0]} sizes="100vw" caption />
            ) : rest.length > 1 ? (
              <div className="filmstrip" aria-label={chapter.title}>
                {rest.map((photo) => (
                  <Frame key={photo.id} photo={photo} sizes="88vw" />
                ))}
              </div>
            ) : null}
          </section>
        );
      })}
    </div>
  );
}
