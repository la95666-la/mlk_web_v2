"use client";

import { useEffect, useRef, useState, ReactNode } from "react";

interface VideoSlideProps {
  slideIndex: number;
  videoSrc: string;
  videoPosition?: "left center" | "right center" | "center";
  children: ReactNode;
  align?: "left" | "center";
}

export function VideoSlide({
  slideIndex,
  videoSrc,
  videoPosition = "center",
  children,
  align = "left",
}: VideoSlideProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([entry]) => setActive(entry.intersectionRatio > 0.3),
      { threshold: [0, 0.3, 0.7, 1] }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      data-slide={slideIndex}
      className="relative w-full"
      style={{ height: "125vh" }}
    >
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        <video
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: videoPosition }}
        />
        <div className="absolute inset-0 bg-black/35" />

        <div className="relative h-full">
          <div
            className={`absolute inset-y-0 flex items-center transition-all duration-1000 ${
              active ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-12"
            }`}
            style={{
              left: "10.42vw",
              right: "10.42vw",
              textAlign: align,
            }}
          >
            <h3
              className="text-white font-bold leading-[1.4]"
              style={{ fontSize: "max(3.23vw, 62px)" }}
            >
              {children}
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}
