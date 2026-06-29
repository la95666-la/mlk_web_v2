import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { Sitemap } from "@/components/sections/Sitemap";
import { CoverHero } from "@/components/sections/CoverHero";
import { VideoSlide } from "@/components/sections/VideoSlide";
import { SolutionIntro } from "@/components/sections/SolutionIntro";
import { SolutionMain } from "@/components/sections/SolutionMain";
import { GlobalHvac } from "@/components/sections/GlobalHvac";
import { Sustainability } from "@/components/sections/Sustainability";
import { BottomLinks } from "@/components/sections/BottomLinks";
import { SectionIndicator } from "@/components/sections/SectionIndicator";

export default function HomePage() {
  return (
    <>
      <Header />
      <SectionIndicator />

      <main className="block">
        <CoverHero />

        <VideoSlide slideIndex={1} videoSrc="/videos/main_1.mp4">
          自研客控硬件 +
          <br />
          战略合作生态，
          <br />
          打造酒店全场景一站式供应链。
        </VideoSlide>

        <VideoSlide
          slideIndex={2}
          videoSrc="/videos/main_2.mp4"
          videoPosition="right center"
        >
          客控 · 门锁 · 电视 · PMS ·
          <br />
          卫浴 · 床品 · 照明，
          <br />
          一家就够，米林客统一交付。
        </VideoSlide>

        <SolutionIntro />

        <SolutionMain />

        <section
          data-slide={5}
          className="relative w-full"
          style={{ height: "125vh" }}
        >
          <div className="sticky top-0 w-full h-screen overflow-hidden bg-[var(--bg-light-04)]">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: "url('/images/main/main_esg.webp')",
              }}
            />
            <div className="absolute inset-0 bg-black/45" />
            <div className="relative h-full grid place-items-center text-white text-center px-8">
              <div className="max-w-[1100px]">
                <p className="text-[var(--or-500)] font-semibold tracking-[0.12em] mb-6">
                  STRATEGIC PARTNERS
                </p>
                <h3
                  className="font-bold leading-[1.4]"
                  style={{ fontSize: "max(3.23vw, 52px)" }}
                >
                  米林客 × 行业头部品牌，
                  <br />
                  以战略合作生态构建酒店全品类供应链。
                </h3>
                <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-white/85 font-semibold text-[15px] md:text-[18px]">
                  <span>长虹 · 电视</span>
                  <span className="opacity-40">|</span>
                  <span>TCL · 电视</span>
                  <span className="opacity-40">|</span>
                  <span>同程 · PMS</span>
                  <span className="opacity-40">|</span>
                  <span>美团 · PMS</span>
                  <span className="opacity-40">|</span>
                  <span>惠达 · 卫浴</span>
                  <span className="opacity-40">|</span>
                  <span>晚安 · 床垫</span>
                  <span className="opacity-40">|</span>
                  <span>心之约 · 床垫</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <GlobalHvac />

        <Sustainability />

        <BottomLinks />

        <Sitemap />
      </main>

      <Footer />
    </>
  );
}
