"use client";

import { useRef, useState } from "react";

export function CoverHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const skip = () => {
    const next = document.querySelector('[data-slide="1"]');
    next?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative w-screen h-screen overflow-hidden bg-black">
      <video
        ref={videoRef}
        src="/videos/main_cover_video.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/35" />

      <div
        className="relative h-full"
        style={{
          paddingLeft: "12.5vw",
          paddingRight: "max(2.6vw, 50px)",
        }}
      >
        <div className="h-full flex flex-col justify-center text-white">
          <p
            className="mb-4 font-medium tracking-wide"
            style={{
              fontSize: "max(1.04vw, 20px)",
              lineHeight: 1.55,
            }}
          >
            酒店全场景 · 一站式供应链平台
          </p>
          <h2
            className="font-bold leading-[1.1]"
            style={{
              fontSize: "max(3.23vw, 62px)",
            }}
          >
            米林客 Millink
          </h2>
          <p
            className="mt-8 max-w-[680px] font-medium leading-[1.55]"
            style={{ fontSize: "max(1.04vw, 18px)" }}
          >
            从智能客控到全品类供应链，一家就够。
            <br />
            携手长虹、TCL、同程、美团、惠达、晚安、心之约等战略伙伴，
            <br />
            为全国 20,000+ 酒店、80 万+ 客房提供智能化与一站式供应方案。
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="/contact?type=owner"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--or-500)] px-6 py-3 text-[15px] font-semibold text-white hover:bg-[#e55f00] transition-colors"
            >
              获取专属方案
            </a>
            <a
              href="/contact?type=survey"
              className="inline-flex items-center gap-2 rounded-full border border-white/70 px-6 py-3 text-[15px] font-semibold text-white hover:bg-white/10 transition-colors"
            >
              预约免费勘测
            </a>
          </div>
        </div>

        {/* Video control bottom-left */}
        <div
          className="absolute flex items-center gap-3 text-white"
          style={{ left: "12.5vw", bottom: "max(8vh, 60px)" }}
        >
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? "暂停" : "播放"}
            className="w-9 h-9 rounded-full grid place-items-center hover:bg-white/10 transition-colors"
          >
            {playing ? (
              <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor">
                <rect x="6" y="5" width="4" height="14" />
                <rect x="14" y="5" width="4" height="14" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor">
                <path d="M7 4l13 8-13 8V4z" />
              </svg>
            )}
          </button>
          <div className="w-[240px] h-[2px] bg-white/30 overflow-hidden">
            <div className="h-full bg-white animate-[progressBar_15s_linear_infinite]" />
          </div>
        </div>

        {/* Skip */}
        <button
          type="button"
          onClick={skip}
          className="absolute text-white text-sm font-semibold tracking-[0.2em] hover:text-white/70 transition-colors"
          style={{ right: "max(2.6vw, 50px)", bottom: "max(8vh, 60px)" }}
        >
          SKIP
        </button>
      </div>

      <style jsx>{`
        @keyframes progressBar {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </section>
  );
}
