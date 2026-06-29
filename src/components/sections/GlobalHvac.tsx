"use client";

import { useEffect, useRef, useState } from "react";

interface CounterCard {
  target: number;
  unit: string;
  desc: string;
  subDesc?: string;
}

const cards: CounterCard[] = [
  {
    target: 20000,
    unit: "+ 家酒店",
    desc: `截至 2025 年底，米林客智能客控系统已服务全国 20,000+ 家酒店
覆盖中高端商务、文旅度假、连锁集团、单体精品等多种业态
2020 年起与阿富尔连锁酒店集团达成战略合作`,
  },
  {
    target: 800000,
    unit: "+ 间客房",
    desc: "智能客控系统累计部署超 80 万间客房",
    subDesc: `灯光 · 空调 · 窗帘 · 电视 · 门锁 一体化控制
"面板 + 语音 + APP" 多种交互方式
蓝牙MESH 5.0 无线方案，新建与改造皆适配`,
  },
  {
    target: 20,
    unit: "+ 分公司",
    desc: `郑州 / 长沙 / 广州 / 北京 / 合肥 / 贵阳 / 长春
江苏 / 浙江 / 西安 / 南昌 / 南宁 / 武汉
成都 / 济南 / 昆明 等 20+ 城本地化服务网络
新疆 / 内蒙古 / 福建 等地设办事处`,
  },
];

function useCountUp(target: number, active: boolean, duration = 2000) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.floor(eased * target));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);
  return value;
}

export function GlobalHvac() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let rafId = 0;
    let stopped = false;
    const check = () => {
      if (stopped) return;
      const rect = node.getBoundingClientRect();
      // Fire once any part of the section is visible
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        setActive(true);
        stopped = true;
        window.removeEventListener("scroll", check);
        window.removeEventListener("resize", check);
        cancelAnimationFrame(rafId);
        return;
      }
      rafId = requestAnimationFrame(check);
    };
    // Initial probe + scroll/resize listeners + rAF safety loop.
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      stopped = true;
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={ref}
      data-slide={6}
      className="relative w-full"
      style={{
        height: "150vh",
        background:
          "linear-gradient(90deg, #000c1b 1.54%, #020e24 54.39%, #000a18 98.93%)",
      }}
    >
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        <video
          src="/videos/main_global.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #000c1b 1.54%, rgba(2,14,36,0.55) 54.39%, #000a18 98.93%)",
          }}
        />

        <div
          className="relative h-full flex flex-col text-white"
          style={{
            paddingLeft: "var(--spacing-x)",
            paddingRight: "var(--spacing-x)",
            paddingTop: "max(12vh, 96px)",
            paddingBottom: "max(8vh, 64px)",
          }}
        >
          <div
            className={`max-w-[1100px] mx-auto text-center transition-all duration-1000 ${
              active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p className="text-[var(--or-500)] font-semibold tracking-[0.12em] mb-4">
              NATIONWIDE FOOTPRINT
            </p>
            <h3
              className="font-bold leading-[1.3]"
              style={{ fontSize: "max(2.6vw, 44px)" }}
            >
              立足深圳，辐射全国，
              <br />
              以本地化服务支撑每一间客房。
            </h3>
            <p
              className="mt-6 text-white/75 leading-[1.7]"
              style={{ fontSize: "max(1.04vw, 17px)" }}
            >
              米林客以深圳总部为研发与生产核心，
              <br />
              在 20+ 个重点城市设立分公司与办事处，
              <br />
              为酒店项目提供从勘测、交付到长期维保的完整本地化能力。
            </p>
          </div>

          <div className="mt-auto grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 md:gap-y-12">
            <CounterBlock card={cards[0]} active={active} />
            <div className="grid grid-rows-2 gap-y-10 md:gap-y-12">
              <CounterBlock card={cards[1]} active={active} compact />
              <CounterBlock card={cards[2]} active={active} compact />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CounterBlock({
  card,
  active,
  compact = false,
}: {
  card: CounterCard;
  active: boolean;
  compact?: boolean;
}) {
  const value = useCountUp(card.target, active);
  const formatted = value.toLocaleString("en-US");
  return (
    <div
      className={`text-white transition-opacity duration-700 ${
        active ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="flex items-baseline gap-2">
        <span
          className="font-bold leading-none"
          style={{ fontSize: compact ? "max(4vw, 60px)" : "max(5.5vw, 80px)" }}
        >
          {formatted}
        </span>
        <span
          className="text-white/80 font-semibold"
          style={{ fontSize: "max(1.5vw, 20px)" }}
        >
          {card.unit}
        </span>
      </div>
      <p
        className="mt-3 whitespace-pre-line text-white leading-[1.6]"
        style={{ fontSize: "max(0.94vw, 15px)" }}
      >
        {card.desc}
      </p>
      {card.subDesc && (
        <p
          className="mt-2 whitespace-pre-line text-white/70 leading-[1.6]"
          style={{ fontSize: "max(0.83vw, 13px)" }}
        >
          {card.subDesc}
        </p>
      )}
    </div>
  );
}
