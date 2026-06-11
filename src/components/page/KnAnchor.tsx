"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface KnAnchorItem {
  id: string;
  label: string;
}

/** kdnavien `.kn-anchor.type-line.is-horizontal.is-sticky` — scrollspy anchor strip */
export function KnAnchor({ items }: { items: KnAnchorItem[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const wrapRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [inkStyle, setInkStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  useEffect(() => {
    const onScroll = () => {
      let current = items[0]?.id;
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 200) current = it.id;
      }
      if (current) setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  useEffect(() => {
    const el = itemRefs.current[active!];
    const wrap = wrapRef.current;
    if (!el || !wrap) return;
    const elRect = el.getBoundingClientRect();
    const wrapRect = wrap.getBoundingClientRect();
    setInkStyle({
      left: elRect.left - wrapRect.left,
      width: elRect.width,
      opacity: 1,
    });
  }, [active]);

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      const offset = 140;
      window.scrollTo({ top: target.offsetTop - offset, behavior: "smooth" });
    }
  };

  return (
    <div className="sticky top-[72px] lg:top-[128px] z-[98] bg-white border-b border-[var(--gr-100)]">
      <div
        className="mx-auto flex items-center overflow-x-auto"
        style={{
          maxWidth: "calc(1440px + var(--spacing-x) * 2)",
          paddingLeft: "var(--spacing-x)",
          paddingRight: "var(--spacing-x)",
        }}
      >
        <div ref={wrapRef} className="relative flex items-center gap-8 whitespace-nowrap">
          {items.map((it) => (
            <a
              key={it.id}
              ref={(el) => {
                itemRefs.current[it.id] = el;
              }}
              href={`#${it.id}`}
              onClick={(e) => onClick(e, it.id)}
              className={cn(
                "py-5 transition-colors",
                active === it.id
                  ? "text-[var(--gr-900)] font-semibold"
                  : "text-[var(--gr-500)] font-medium hover:text-[var(--gr-900)]"
              )}
              style={{ fontSize: "var(--font-sm)" }}
            >
              {it.label}
            </a>
          ))}
          <span
            aria-hidden
            className="absolute bottom-0 h-[2px] bg-[var(--gr-900)] transition-all duration-300"
            style={{
              left: inkStyle.left,
              width: inkStyle.width,
              opacity: inkStyle.opacity,
            }}
          />
        </div>
      </div>
    </div>
  );
}
