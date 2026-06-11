"use client";

import { useEffect, useRef, useState } from "react";

export function Sustainability() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const onScroll = () => {
      const rect = node.getBoundingClientRect();
      const total = node.offsetHeight - window.innerHeight;
      const traveled = Math.max(0, -rect.top);
      setProgress(Math.max(0, Math.min(1, traveled / total)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scale = 0.4 + progress * 0.6;
  const clipInset = (1 - progress) * 35;
  // Title fades out between progress 0.25 and 0.45 — well before the growing video
  // can cover the subtitle line.
  const titleOpacity =
    progress < 0.25 ? 1 : progress > 0.45 ? 0 : 1 - (progress - 0.25) / 0.2;

  return (
    <section
      ref={ref}
      data-slide={7}
      className="relative w-full bg-white"
      style={{ height: "150vh" }}
    >
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-white">
        <div
          className="absolute inset-x-0 z-20 text-center text-[var(--gr-900)]"
          style={{
            top: "max(12vh, 100px)",
            opacity: titleOpacity,
            transform: `translateY(${-progress * 30}px)`,
            pointerEvents: titleOpacity === 0 ? "none" : "auto",
          }}
        >
          <h3
            className="font-bold leading-[1.05]"
            style={{ fontSize: "max(5.5vw, 80px)" }}
          >
            Empowering
            <br />
            Every Stay
          </h3>
          <p
            className="mt-6 text-[var(--gr-700)] leading-[1.7]"
            style={{ fontSize: "max(1.04vw, 17px)" }}
          >
            以硬件 + 生态 + 服务一体化，
            <br />
            重塑每一次入住体验，赋能每一家酒店的长期增长。
          </p>
        </div>

        <div
          className="absolute inset-0 grid place-items-center z-10"
          style={{
            clipPath: `inset(${clipInset}% 0 0 0)`,
            transform: `scale(${scale})`,
            transition: "transform 0.1s linear, clip-path 0.1s linear",
          }}
        >
          <video
            src="/videos/main_esg.mp4"
            poster="/images/static/main_esg_thumb.2e980296.webp"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
