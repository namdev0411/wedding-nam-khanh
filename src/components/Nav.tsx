"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#vao", label: "Hỷ" },
  { href: "#thiep", label: "Thiệp" },
  { href: "#truyen", label: "Chuyện" },
  { href: "#anh", label: "Ảnh" },
  { href: "#chuc", label: "RSVP" },
] as const;

export function Nav() {
  const [active, setActive] = useState("#vao");

  useEffect(() => {
    const onScroll = () => {
      const mark = window.scrollY + window.innerHeight * 0.42;
      let current: (typeof links)[number]["href"] = links[0].href;
      for (const link of links) {
        const el = document.getElementById(link.href.slice(1));
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= mark) current = link.href;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="dock" aria-label="Điều hướng">
      {links.map((link) => (
        <a key={link.href} href={link.href} className={active === link.href ? "is-on" : ""}>
          {link.label}
        </a>
      ))}
    </nav>
  );
}
