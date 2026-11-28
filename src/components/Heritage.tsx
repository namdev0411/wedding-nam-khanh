"use client";

import { useInView } from "@/hooks/useInView";
import type { ReactNode } from "react";

function Leaf() {
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true">
      <path
        d="M40 8 C22 28 16 48 40 72 C64 48 58 28 40 8 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M40 16 L40 64" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <ellipse cx="54" cy="46" rx="7" ry="10" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function Altar() {
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true">
      <path d="M22 58 H58" stroke="currentColor" strokeWidth="1.6" />
      <path d="M18 64 H62" stroke="currentColor" strokeWidth="1.6" />
      <path d="M28 18 V52" stroke="currentColor" strokeWidth="1.4" />
      <path d="M40 12 V52" stroke="currentColor" strokeWidth="1.4" />
      <path d="M52 18 V52" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="28" cy="16" r="2.2" fill="currentColor" />
      <circle cx="40" cy="10" r="2.2" fill="currentColor" />
      <circle cx="52" cy="16" r="2.2" fill="currentColor" />
    </svg>
  );
}

function AoDai() {
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true">
      <path
        d="M40 10 C36 10 32 16 32 22 V34 L18 70 H30 L40 42 L50 70 H62 L48 34 V22 C48 16 44 10 40 10 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M36 24 H44" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function DragonPhoenix() {
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true">
      <path
        d="M16 50 C28 22 52 22 48 40 C44 54 28 50 36 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M64 30 C52 58 28 58 32 40 C36 26 52 30 44 44"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="18" cy="48" r="2" fill="currentColor" />
      <circle cx="62" cy="32" r="2" fill="currentColor" />
    </svg>
  );
}

function Trays() {
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true">
      <rect x="16" y="20" width="48" height="40" rx="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <rect x="22" y="26" width="36" height="28" rx="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <rect x="34" y="34" width="5" height="14" fill="currentColor" />
      <rect x="41" y="34" width="5" height="14" fill="currentColor" />
    </svg>
  );
}

const MOTIFS: { title: string; line: string; icon: ReactNode }[] = [
  { title: "Trầu cau", line: "Miếng trầu là đầu câu chuyện.", icon: <Leaf /> },
  { title: "Lễ gia tiên", line: "Thắp hương, báo với tổ tiên.", icon: <Altar /> },
  { title: "Áo dài", line: "Tà áo ngày vui.", icon: <AoDai /> },
  { title: "Long phụng", line: "Rồng bay, phượng múa.", icon: <DragonPhoenix /> },
  { title: "Mâm quả", line: "Mâm quả thay lời hỏi cưới.", icon: <Trays /> },
];

function Motif({ title, line, icon }: { title: string; line: string; icon: ReactNode }) {
  const ref = useInView<HTMLElement>();
  return (
    <article className="motif reveal" ref={ref}>
      <div className="motif-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{line}</p>
    </article>
  );
}

export function Heritage() {
  return (
    <section className="heritage" id="nguon">
      <header className="gallery-head">
        <p className="kicker">Nguồn cội</p>
        <h2 className="lede">Nghi lễ Việt, vẽ bằng nét chứ không phải đồ lưu niệm.</h2>
      </header>
      <div className="motifs">
        {MOTIFS.map((m) => (
          <Motif key={m.title} {...m} />
        ))}
      </div>
    </section>
  );
}
