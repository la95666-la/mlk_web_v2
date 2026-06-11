"use client";

import { ReactNode, useEffect, useRef, useState } from "react";

interface PageHeroProps {
  title: ReactNode;
  desc?: ReactNode;
  subDesc?: ReactNode;
  /** Background image url — kdnavien-style full-bleed photo behind white title */
  imageUrl?: string;
  /** Background gradient as a fallback when no imageUrl is provided */
  gradient?: string;
}

const defaultGradient =
  "linear-gradient(120deg,#0b1b3d 0%,#142a5e 55%,#1a3473 100%)";

export function PageHero({
  title,
  desc,
  subDesc,
  imageUrl,
  gradient = defaultGradient,
}: PageHeroProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden"
      style={{
        height: "550px",
      }}
    >
      <div className="absolute inset-0" style={{ background: gradient }}>
        {imageUrl && (
          <div
            className="absolute inset-0 bg-cover bg-center opacity-90"
            style={{ backgroundImage: `url('${imageUrl}')` }}
          />
        )}
      </div>

      <div
        className="relative h-full w-full"
        style={{
          paddingLeft: "var(--spacing-x)",
          paddingRight: "var(--spacing-x)",
          paddingTop: "var(--spacing-y-lg)",
          paddingBottom: "var(--spacing-y-lg)",
        }}
      >
        <div className={`mx-auto max-w-[1440px] h-full flex items-center text-white ${visible ? "is-visible" : ""}`}>
          <div className="visual-tit">
            <h1
              className="font-extrabold leading-[1.1]"
              style={{
                fontSize: "var(--font-6xl)",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(25px)",
                transition: "opacity 1s ease, transform 1s ease",
              }}
            >
              {title}
            </h1>
            {desc && (
              <p
                className="font-bold mt-8"
                style={{
                  fontSize: "var(--font-3xl)",
                  lineHeight: 1.35,
                  wordBreak: "keep-all",
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(25px)",
                  transition: "opacity 1s ease 0.4s, transform 1s ease 0.4s",
                }}
              >
                {desc}
              </p>
            )}
            {subDesc && (
              <p
                className="mt-4 text-white/85"
                style={{
                  fontSize: "var(--font-sm)",
                  lineHeight: "var(--lh-sm)",
                  wordBreak: "keep-all",
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(25px)",
                  transition: "opacity 1s ease 0.8s, transform 1s ease 0.8s",
                }}
              >
                {subDesc}
              </p>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 1239px) {
          section { height: auto !important; }
          section > div:last-child {
            padding-top: 80px;
            padding-bottom: 20px;
          }
        }
      `}</style>
    </section>
  );
}
