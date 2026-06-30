"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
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
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  // Treat the header as "on a dark hero" only when explicitly told the hero is dark
  // AND the user hasn't scrolled past the hero yet.
  const atTop = !lightHero && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed top-0 inset-x-0 z-[99] transition-[background-color,border-color] duration-300 ease-out",
        "h-[72px] lg:h-[128px]",
        atTop
          ? "bg-transparent border-b border-white/0"
          : "bg-white border-b border-[var(--gr-100)]"
      )}
      onMouseLeave={() => setHoveredIdx(null)}
    >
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
            "hidden lg:flex relative items-center justify-end transition-colors",
            atTop ? "text-white/90" : "text-[var(--gr-700)]"
          )}
        >
          <button
            type="button"
            className="inline-flex items-center justify-center hover:opacity-80 transition-opacity"
            aria-label="打开全站菜单"
            aria-controls="site-utility-menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <MenuIcon className="w-6 h-6" />
          </button>

          <div
            id="site-utility-menu"
            className={cn(
              "absolute right-0 top-full mt-5 w-[260px] bg-white text-[var(--gr-900)]",
              "border border-[var(--gr-100)] shadow-[0_18px_48px_rgba(0,0,0,0.12)]",
              "transition-all duration-200 ease-out",
              menuOpen
                ? "opacity-100 translate-y-0 visible"
                : "opacity-0 -translate-y-2 invisible"
            )}
          >
            <nav aria-label="全站快捷菜单" className="py-3">
              {[...topLinks, ...outLinks].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-5 py-3 text-[15px] font-medium hover:bg-[var(--gr-50)] transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <button
                type="button"
                className="flex w-full items-center justify-between px-5 py-3 text-left text-[15px] font-medium hover:bg-[var(--gr-50)] transition-colors"
                aria-label="语言选择"
              >
                <span>简体中文</span>
                <ArrowDownIcon className="w-3.5 h-3.5" />
              </button>
            </nav>
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label="打开全站菜单"
          aria-controls="mobile-site-menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className={cn(
            "lg:hidden ml-auto",
            atTop ? "text-white" : "text-[var(--gr-900)]"
          )}
        >
          <MenuIcon className="w-7 h-7" />
        </button>

        <div
          id="mobile-site-menu"
          className={cn(
            "lg:hidden absolute right-5 top-[calc(100%+8px)] w-[min(calc(100vw-40px),320px)]",
            "bg-white text-[var(--gr-900)] border border-[var(--gr-100)]",
            "shadow-[0_18px_48px_rgba(0,0,0,0.12)] transition-all duration-200 ease-out",
            menuOpen
              ? "opacity-100 translate-y-0 visible"
              : "opacity-0 -translate-y-2 invisible"
          )}
        >
          <nav aria-label="移动端全站菜单" className="py-3">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-5 py-3 text-[15px] font-semibold hover:bg-[var(--gr-50)] transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="my-2 border-t border-[var(--gr-100)]" />
            {[...topLinks, ...outLinks].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-5 py-3 text-[15px] font-medium hover:bg-[var(--gr-50)] transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              className="flex w-full items-center justify-between px-5 py-3 text-left text-[15px] font-medium hover:bg-[var(--gr-50)] transition-colors"
              aria-label="语言选择"
            >
              <span>简体中文</span>
              <ArrowDownIcon className="w-3.5 h-3.5" />
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
