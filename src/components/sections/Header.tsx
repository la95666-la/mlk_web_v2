"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { mainNav, topLinks, outLinks } from "@/data/nav";
import { ArrowDownIcon, MenuIcon } from "@/components/icons";
import { MillinkLogo } from "@/components/MillinkLogo";

interface HeaderProps {
  /** If the page beneath the header is light (white), the header must always
   *  render its solid-white-on-dark-text state — even at scroll position 0 —
   *  or it disappears against the page background. */
  lightHero?: boolean;
}

export function Header({ lightHero = false }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  // Treat the header as "on a dark hero" only when explicitly told the hero is dark
  // AND the user hasn't scrolled past the hero yet.
  const atTop = !lightHero && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-[99] transition-[background-color,border-color] duration-300 ease-out",
        "h-[72px] lg:h-[128px]",
        atTop
          ? "bg-transparent border-b border-white/0"
          : "bg-white border-b border-[var(--gr-100)]"
      )}
      onMouseLeave={() => setHoveredIdx(null)}
    >
      {/* Top utility row — desktop only */}
      <div className="hidden lg:flex absolute top-4 right-20 items-center gap-2 text-[14px] text-[var(--gr-700)]">
        {topLinks.map((l, i) => (
          <span key={l.href} className="flex items-center gap-2">
            {i > 0 && <span className="text-[var(--gr-300)]">·</span>}
            <Link
              href={l.href}
              className="hover:text-[var(--gr-900)] transition-colors"
            >
              {l.label}
            </Link>
          </span>
        ))}
      </div>

      <div className="h-full flex items-center lg:items-start lg:pt-[36px] px-5 lg:px-[clamp(20px,calc(20px+(100vw-1240px)*0.1363636364),80px)]">
        <h1 className="flex items-center">
          <Link href="/" title="米林客首页" className="flex">
            <MillinkLogo
              variant={atTop ? "light" : "dark"}
              className="h-[18px] lg:h-[22px] w-auto transition-colors"
            />
          </Link>
        </h1>

        {/* Main nav — desktop */}
        <nav className="hidden lg:flex flex-1 justify-center">
          <ul className="flex items-center gap-[max(2.6vw,50px)]">
            {mainNav.map((item, idx) => (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() => setHoveredIdx(idx)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "block py-2 text-[18px] font-semibold transition-colors",
                    hoveredIdx === idx
                      ? "text-[var(--or-500)]"
                      : atTop
                      ? "text-white hover:text-[var(--or-500)]"
                      : "text-[var(--gr-900)] hover:text-[var(--or-500)]"
                  )}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div
                    className={cn(
                      "absolute left-1/2 -translate-x-1/2 top-full pt-2 transition-all duration-300",
                      hoveredIdx === idx
                        ? "opacity-100 visible"
                        : "opacity-0 invisible"
                    )}
                  >
                    <div className="min-w-[200px] rounded-md bg-white shadow-[0_6px_24px_rgba(0,0,0,0.08)] border border-[var(--gr-100)] py-3">
                      {item.children.map((c) => (
                        <Link
                          key={c.label}
                          href={c.href}
                          className="block whitespace-nowrap px-4 py-2 text-[15px] text-[var(--gr-700)] hover:text-[var(--nv-700)] transition-colors"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Utils — desktop */}
        <div
          className={cn(
            "hidden lg:flex items-center gap-6 text-[14px] transition-colors",
            atTop ? "text-white/90" : "text-[var(--gr-700)]"
          )}
        >
          <div className="flex items-center gap-3">
            {outLinks.map((l, i) => (
              <span key={l.href} className="flex items-center gap-3">
                {i > 0 && <span className="opacity-40">|</span>}
                <Link
                  href={l.href}
                  className="hover:opacity-80 transition-opacity"
                >
                  {l.label}
                </Link>
              </span>
            ))}
          </div>
          <button
            type="button"
            className="flex items-center gap-1 hover:opacity-80 transition-opacity"
            aria-label="语言选择"
          >
            <span>简体中文</span>
            <ArrowDownIcon className="w-3 h-3" />
          </button>
          <button
            type="button"
            aria-label="打开全站菜单"
          >
            <MenuIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label="打开全站菜单"
          className={cn(
            "lg:hidden ml-auto",
            atTop ? "text-white" : "text-[var(--gr-900)]"
          )}
        >
          <MenuIcon className="w-7 h-7" />
        </button>
      </div>
    </header>
  );
}
