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
  // Title stays visible the whole way through — instead it interpolates its
  // color from dark (over the white page) to white (over the grown video).
  // Phase 0.3 → 0.7 covers the moment the scaling video sweeps across the title.
  const colorPhase = Math.max(0, Math.min(1, (progress - 0.3) / 0.4));
  const titleChannel = Math.round(26 + (255 - 26) * colorPhase); // #1a → #ff
  const titleColor = `rgb(${titleChannel}, ${titleChannel}, ${titleChannel})`;
  const subChannel = Math.round(77 + (255 - 77) * colorPhase); // #4d → #ff
  const subColor = `rgb(${subChannel}, ${subChannel}, ${subChannel})`;
  // Position: anchor near the top (12vh) at start, slide to viewport center
  // (50vh + translateY(-50%)) as the video grows to fill the screen.
  const topVh = 12 + 38 * progress; // 12vh → 50vh
  const translateYPct = -50 * progress; // 0% → -50% (vertical centering)

  return (
    <section
      ref={ref}
      data-slide={7}
      className="relative w-full bg-white"
      style={{ height: "150vh" }}
    >
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-white">
        <div
          className="absolute inset-x-0 z-20 text-center"
          style={{
            top: `${topVh}vh`,
            transform: `translateY(${translateYPct}%)`,
            transition: "top 0.1s linear, transform 0.1s linear",
          }}
        >
          <h3
            className="font-bold leading-[1.05]"
            style={{
              fontSize: "max(5.5vw, 80px)",
              color: titleColor,
              transition: "color 0.1s linear",
            }}
          >
            Empowering
            <br />
            Every Stay
          </h3>
          <p
            className="mt-6 leading-[1.7]"
            style={{
              fontSize: "max(1.04vw, 17px)",
              color: subColor,
              transition: "color 0.1s linear",
            }}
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
