"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const dots = [
  { label: "智能客控 · 灯光 / 空调 / 窗帘", icon: "/images/main/icon1.png", top: "40%", left: "33%" },
  { label: "智能门锁 / 电子门牌", icon: "/images/main/icon2.png", top: "57%", left: "47%" },
  { label: "酒店电视 · 长虹 / TCL", icon: "/images/main/icon3.png", top: "28%", left: "50%" },
  { label: "床品 / 卫浴 · 一站式供应", icon: "/images/main/icon4.png", top: "39%", left: "57%" },
];

export function SolutionIntro() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const onScroll = () => {
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      const ratio = Math.max(0, Math.min(1, 1 - rect.top / vh));
      setProgress(ratio);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scale = 0.7 + progress * 0.3;
  const opacity = Math.min(1, progress * 1.5);
  const dotsVisible = progress > 0.5;

  return (
    <section
      ref={ref}
      data-slide={3}
      className="relative w-full bg-white"
      style={{ height: "150vh" }}
    >
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        <div
          className="relative h-full grid grid-cols-1 lg:grid-cols-2 items-center"
          style={{
            paddingLeft: "var(--spacing-x)",
            paddingRight: "var(--spacing-x)",
          }}
        >
          <div
            className="transition-all duration-700"
            style={{
              opacity,
              transform: `translateY(${(1 - opacity) * 30}px)`,
            }}
          >
            <p
              className="mb-4 text-[var(--or-500)] font-semibold tracking-wide"
              style={{ fontSize: "max(1.04vw, 16px)" }}
            >
              ONE-STOP HOTEL SUPPLY CHAIN
            </p>
            <h3
              className="font-bold text-[var(--gr-900)] leading-[1.25]"
              style={{ fontSize: "max(2.6vw, 44px)" }}
            >
              一张方案，
              <br />
              覆盖酒店每一个场景。
            </h3>
            <p
              className="mt-8 text-[var(--gr-700)] leading-[1.7] max-w-[460px]"
              style={{ fontSize: "max(1.04vw, 17px)" }}
            >
              米林客整合自研客控硬件与战略生态伙伴产品，
              <br />
              从客控、门锁、电视到 PMS、床品、卫浴，
              <br />
              为新建与改造酒店提供一站式智能化与品类供应方案。
            </p>
          </div>

          <div className="relative aspect-[1707/960] w-full">
            <div
              className="relative w-full h-full transition-transform duration-700"
              style={{ transform: `scale(${scale})` }}
            >
              <Image
                src="/images/main/main_home_intro.png"
                alt="米林客酒店智能化场景示意"
                fill
                sizes="50vw"
                className="object-contain"
                priority={false}
              />

              {dots.map((dot) => (
                <div
                  key={dot.label}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-700 ${
                    dotsVisible
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-50"
                  }`}
                  style={{ top: dot.top, left: dot.left }}
                >
                  <div className="relative">
                    <span className="absolute inset-0 w-10 h-10 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 rounded-full bg-[var(--nv-700)]/20 animate-ping" />
                    <span className="absolute inset-0 w-7 h-7 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 rounded-full bg-[var(--nv-700)]/30" />
                    <button
                      type="button"
                      className="relative w-5 h-5 rounded-full bg-[var(--nv-700)] shadow-md grid place-items-center"
                      aria-label={dot.label}
                    >
                      <span className="w-2 h-2 rounded-full bg-white" />
                    </button>
                    <span className="absolute left-full ml-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-white shadow-md px-3 py-1.5 text-[13px] font-semibold text-[var(--gr-900)] flex items-center gap-2">
                      <Image
                        src={dot.icon}
                        alt=""
                        width={18}
                        height={18}
                        className="w-4 h-4 object-contain"
                      />
                      {dot.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
