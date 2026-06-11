"use client";

import { useEffect, useState } from "react";

const TOTAL = 8;

export function SectionIndicator() {
  const [current, setCurrent] = useState(1);

  useEffect(() => {
    const detect = () => {
      const slides = Array.from(
        document.querySelectorAll<HTMLElement>("[data-slide]")
      );
      const offsets = slides.map((el) => ({
        idx: Number(el.dataset.slide),
        top: el.getBoundingClientRect().top,
      }));
      const inView =
        offsets
          .filter((o) => o.top <= window.innerHeight / 2)
          .sort((a, b) => b.top - a.top)[0]?.idx ?? 0;
      // Cover hero counts as "1" (slide 0). Others are slide+1.
      const next = inView === 0 ? 1 : inView + 1;
      setCurrent(Math.max(1, Math.min(TOTAL, next)));
    };
    detect();
    window.addEventListener("scroll", detect, { passive: true });
    window.addEventListener("resize", detect);
    return () => {
      window.removeEventListener("scroll", detect);
      window.removeEventListener("resize", detect);
    };
  }, []);

  const move = (dir: 1 | -1) => {
    const target = current - 1 + dir;
    const node = document.querySelector(`[data-slide="${target}"]`);
    if (node) {
      node.scrollIntoView({ behavior: "smooth" });
    } else if (dir === -1) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div
      className="fixed top-1/2 -translate-y-1/2 z-[1000] hidden lg:flex flex-col items-center gap-3 text-white"
      style={{ right: "max(2.6vw, 50px)" }}
    >
      <button
        type="button"
        onClick={() => move(-1)}
        aria-label="이전 섹션"
        className="opacity-40 hover:opacity-100 transition-opacity"
      >
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none">
          <path d="M5 15l7-7 7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div className="flex flex-col items-center font-semibold text-[15px] tracking-wider mix-blend-difference">
        <span>{String(current).padStart(2, "0")}</span>
        <span className="w-px h-6 bg-current opacity-50 my-1" />
        <span className="opacity-60">{String(TOTAL).padStart(2, "0")}</span>
      </div>

      <button
        type="button"
        onClick={() => move(1)}
        aria-label="다음 섹션"
        className="opacity-100 hover:opacity-100 transition-opacity"
      >
        <svg viewBox="0 0 24 24" width={22} height={22} fill="none">
          <path d="M5 9l7 7 7-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
