"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface Brand {
  key: string;
  label: string;
  name: string;
  positioning: string;
  desc: string;
  subDesc: string;
  bg: string;
  highlights: { caption: string; src: string }[];
}

const brands: Brand[] = [
  {
    key: "millink",
    label: "Millink · flagship",
    name: "米林客",
    positioning: "高端直营 · 集团利润底盘",
    desc: "面向中高端商务、文旅与连锁酒店\n提供智能客控与全品类一站式供应",
    subDesc:
      "自研智能客控、智能门锁、智能门牌、智能照明等硬件，叠加长虹、TCL、同程、美团、惠达、晚安、心之约等战略生态产品，由米林客统一售前售后交付，已服务全国 18,000+ 家酒店。",
    bg: "/images/main/home1.webp",
    highlights: [
      {
        caption: "智能客控系统 · 灯光 / 空调 / 窗帘",
        src: "/images/main/img_solution_main_1_thumb_1.png",
      },
      {
        caption: "智能门锁 · 自研无线方案",
        src: "/images/main/img_solution_main_1_thumb_2.png",
      },
    ],
  },
  {
    key: "hemeibang",
    label: "Hemeibang · channel",
    name: "和美邦",
    positioning: "渠道招商 · 全国下沉",
    desc: "面向地市级渠道商与工程商\n以城市代理体系实现全国快速覆盖",
    subDesc:
      "依托米林客自研产品与生态合作 SKU，以区域保护、培训认证与利润测算体系赋能渠道伙伴。已构建覆盖郑州、长沙、广州、合肥、贵阳、长春等 20+ 城的本地化渠道网络。",
    bg: "/images/main/home2.webp",
    highlights: [
      {
        caption: "城市代理招商 · 区域保护政策",
        src: "/images/main/img_solution_main_2_thumb_1.png",
      },
      {
        caption: "渠道商培训认证体系",
        src: "/images/main/img_solution_main_2_thumb_2.png",
      },
    ],
  },
  {
    key: "meilinke",
    label: "Meilinke · value",
    name: "美林客",
    positioning: "极致性价比 · 下沉补位",
    desc: "面向县域市场与单体快改酒店\n以标准化包装实现快速交付",
    subDesc:
      "聚焦下沉市场低成本智能化升级需求，提供「客控 + 门锁 + 照明」基础组合包，48 小时极速发货，3 天完成单店改造。已在三四线城市批量落地。",
    bg: "/images/main/home3.webp",
    highlights: [
      {
        caption: "标准包 · 客控 + 门锁 + 照明",
        src: "/images/main/img_solution_main_3_thumb_1.png",
      },
      {
        caption: "48 小时极速发货",
        src: "/images/main/img_solution_main_3_thumb_2.png",
      },
    ],
  },
  {
    key: "haobangshou",
    label: "Haobangshou · service",
    name: "好帮手",
    positioning: "后端服务中台 · 维保托管 + 物资复购",
    desc: "为存量酒店提供\n全国统一的维保、巡检与托管服务",
    subDesc:
      "依托全国 20+ 分公司与办事处的本地化团队，承接售后维保、年度托管、定期巡检与酒店物资集采复购，让客户终生价值最大化。SLA 响应不超过 24 小时。",
    bg: "/images/main/home4.webp",
    highlights: [
      {
        caption: "全国维保网络 · 24h 响应",
        src: "/images/main/img_solution_main_4_thumb_1.png",
      },
      {
        caption: "年度托管 + 物资集采复购",
        src: "/images/main/img_solution_main_4_thumb_2.png",
      },
    ],
  },
];

export function SolutionMain() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = brands[activeIdx];

  return (
    <section data-slide={4} className="relative w-full" style={{ height: "100vh" }}>
      <div className="sticky top-0 w-full h-screen overflow-hidden bg-black">
        {/* Backgrounds */}
        {brands.map((b, idx) => (
          <Image
            key={b.key}
            src={b.bg}
            alt={b.name}
            fill
            sizes="100vw"
            className={cn(
              "object-cover transition-opacity duration-700",
              idx === activeIdx ? "opacity-100" : "opacity-0"
            )}
            priority={idx === 0}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />

        {/* Info panel */}
        <div
          className="relative h-full flex items-center text-white"
          style={{
            paddingLeft: "var(--spacing-x)",
            paddingRight: "var(--spacing-x)",
          }}
        >
          <div
            key={active.key}
            className="max-w-[680px] animate-[fadeUp_0.7s_ease-out]"
          >
            <strong
              className="block uppercase text-[var(--or-500)] font-bold tracking-[0.08em]"
              style={{ fontSize: "max(1.04vw, 16px)" }}
            >
              {active.label}
            </strong>
            <h4
              className="mt-3 font-extrabold leading-tight"
              style={{ fontSize: "max(2.08vw, 40px)" }}
            >
              {active.name}
              <span
                className="block mt-2 text-white/80 font-semibold"
                style={{ fontSize: "max(1vw, 18px)" }}
              >
                {active.positioning}
              </span>
            </h4>
            <p
              className="mt-6 font-semibold leading-[1.4] whitespace-pre-line"
              style={{ fontSize: "max(1.25vw, 22px)" }}
            >
              {active.desc}
            </p>
            <p className="mt-4 text-[15px] md:text-[16px] leading-[1.7] text-white/80">
              {active.subDesc}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 max-w-[460px]">
              {active.highlights.map((h) => (
                <figure
                  key={h.caption}
                  className="rounded-md overflow-hidden bg-white/10 p-3 backdrop-blur"
                >
                  <div className="aspect-square rounded bg-white grid place-items-center overflow-hidden">
                    <Image
                      src={h.src}
                      alt={h.caption}
                      width={180}
                      height={180}
                      className="w-full h-full object-contain p-3"
                    />
                  </div>
                  <figcaption className="mt-2 text-[12px] leading-snug text-white/90">
                    {h.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>

        {/* Tab bar */}
        <div
          className="absolute bottom-0 inset-x-0 grid grid-cols-4 bg-white/90 backdrop-blur border-t border-white/40 z-10"
          style={{ height: "max(8.33vh, 80px)" }}
        >
          {brands.map((b, idx) => (
            <button
              key={b.key}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={cn(
                "relative flex flex-col items-center justify-center font-bold transition-colors px-2",
                idx === activeIdx
                  ? "text-[var(--gr-900)]"
                  : "text-[var(--gr-500)] hover:text-[var(--gr-900)]"
              )}
            >
              <span style={{ fontSize: "max(1.04vw, 17px)" }}>{b.name}</span>
              <span
                className="hidden md:block mt-0.5 font-medium opacity-70"
                style={{ fontSize: "max(0.72vw, 12px)" }}
              >
                {b.positioning.split(" · ")[0]}
              </span>
              {idx === activeIdx && (
                <span className="absolute top-0 inset-x-0 h-[3px] bg-[var(--nv-700)]" />
              )}
            </button>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
