import { ReactNode } from "react";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { Sitemap } from "@/components/sections/Sitemap";

interface PageShellProps {
  children: ReactNode;
  /** Set to true when the page hero is light (white). Forces the header to
   *  render solid-white-with-dark-text, so it doesn't disappear against the
   *  white page background. PageHeroLite pages should pass this. */
  lightHero?: boolean;
}

export function PageShell({ children, lightHero = false }: PageShellProps) {
  return (
    <>
      <Header lightHero={lightHero} />
      <main className="block">{children}</main>
      <Sitemap />
      <Footer />
    </>
  );
}
