"use client";

import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { useEffect, useRef, useState } from "react";

const areas = [
  {
    title: "酒店业主咨询",
    leadIn: "10 分钟内 ",
    description: "为您匹配专属顾问，提供方案预估与免费勘测。",
    href: "/contact?type=owner",
  },
  {
    title: "渠道招商加盟",
    leadIn: "和美邦 ",
    description: "区域保护 · 培训认证 · 利润测算，城市代理一站申请。",
    href: "/partnership",
  },
];

export function BottomLinks() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => e.intersectionRatio > 0.2 && setActive(true),
      { threshold: [0.2] }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} data-slide={8} className="relative w-full bg-white">
      <div
        className="text-center text-[var(--gr-900)]"
        style={{
          paddingTop: "max(10.83vh, 104px)",
          paddingBottom: "max(7.71vh, 74px)",
        }}
      >
        <p className="text-[var(--or-500)] font-semibold tracking-[0.12em] mb-4">
          LET&apos;S TALK
        </p>
        <h3
          className={`font-bold leading-[1.4] transition-all duration-700 ${
            active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ fontSize: "max(3.23vw, 56px)" }}
        >
          携手米林客，
          <br className="md:hidden" />
          共建酒店智慧未来。
        </h3>
      </div>

      <div className="relative">
        <div
          className="relative overflow-hidden"
          style={{
            clipPath: active ? "inset(0 0 0 0)" : "inset(0 0 100% 0)",
            transition: "clip-path 1s ease-out 0.4s",
          }}
        >
          <div
            className="relative bg-cover bg-center"
            style={{
              backgroundImage: "url('/images/static/bg_story.e8b8ba64.jpg')",
              minHeight: "min(60vh, 600px)",
            }}
          >
            <div className="absolute inset-0 bg-black/45" />

            <div
              className="relative grid grid-cols-1 lg:grid-cols-2 lg:divide-x lg:divide-white/30 text-white"
              style={{
                paddingTop: "max(10vh, 100px)",
                paddingBottom: "max(10vh, 100px)",
                paddingLeft: "var(--spacing-x)",
                paddingRight: "var(--spacing-x)",
              }}
            >
              {areas.map((area) => (
                <Link
                  key={area.title}
                  href={area.href}
                  className="group flex flex-col items-center justify-center text-center px-6 py-10 transition-transform hover:-translate-y-1"
                >
                  <h4
                    className="font-bold"
                    style={{ fontSize: "max(2.08vw, 38px)" }}
                  >
                    {area.title}
                  </h4>
                  <p
                    className="mt-5 leading-[1.6] text-white/85"
                    style={{ fontSize: "max(1.04vw, 17px)" }}
                  >
                    <span>{area.leadIn}</span>
                    {area.description}
                  </p>
                  <span className="mt-8 inline-flex items-center gap-2 text-[15px] font-semibold border-b border-white/70 pb-1 group-hover:border-white">
                    立即咨询
                    <ArrowRightIcon className="w-5 h-5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
