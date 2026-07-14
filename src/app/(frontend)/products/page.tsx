import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page/PageShell";
import { PageHeroLite } from "@/components/page/PageHeroLite";
import { ColumnSection, FullSection } from "@/components/page/ColumnSection";
import { ServiceGuideStrip } from "@/components/page/blocks";
import { ProductCatalog } from "@/components/products/ProductCatalog";
import { ArrowRightIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "产品与生态 · 米林客 Millink",
  description: "米林客自研客控硬件 + 战略合作生态，构建酒店全品类供应链。",
};

const ecosystem = [
  { brand: "长虹", category: "酒店电视" },
  { brand: "TCL", category: "酒店电视" },
  { brand: "同程", category: "酒店 PMS" },
  { brand: "美团", category: "酒店 PMS" },
  { brand: "惠达", category: "酒店卫浴" },
  { brand: "晚安", category: "酒店床垫" },
  { brand: "心之约", category: "酒店床垫" },
];

export default function ProductsPage() {
  return (
    <PageShell lightHero>
      <PageHeroLite
        title="产品与生态"
        desc="米林客的产品体系分为两层：自研客控硬件作为平台底盘，战略合作 SKU 作为品类延展。两者由米林客统一售前售后交付。"
      />

      <ColumnSection
        eyebrow="MILLINK PRODUCT CENTER"
        title="酒店智能产品"
        description="覆盖智能面板、照明、门锁、门显、语音交互、无人配送与自助入住等酒店核心场景。当前展示 29 款已确认产品。"
        tone="white"
      >
        <ProductCatalog />
      </ColumnSection>

      <ColumnSection
        eyebrow="STRATEGIC ECOSYSTEM"
        title="战略合作生态"
        description="米林客 × 头部品牌联合定制酒店专供 SKU — 由米林客统一交付，酒店采购一次决策。"
        tone="gray"
      >
        <ul className="flex flex-col">
          {ecosystem.map((e, i) => (
            <li
              key={e.brand}
              className={`border-b border-[var(--gr-100)] ${
                i === 0 ? "border-t" : ""
              }`}
            >
              <div className="flex items-center justify-between py-8">
                <div className="flex items-baseline gap-6">
                  <span
                    className="font-extrabold text-[var(--gr-900)]"
                    style={{ fontSize: "var(--font-4xl)" }}
                  >
                    {e.brand}
                  </span>
                  <span className="text-[var(--gr-500)] tracking-[0.08em]">×</span>
                  <span
                    className="font-bold text-[var(--gr-700)]"
                    style={{ fontSize: "var(--font-xl)" }}
                  >
                    米林客
                  </span>
                </div>
                <div className="flex items-center gap-6">
                  <span
                    className="hidden md:block text-[var(--gr-500)]"
                    style={{ fontSize: "var(--font-sm)" }}
                  >
                    {e.category}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </ColumnSection>

      <FullSection tone="white">
        <div
          className="mx-auto"
          style={{
            maxWidth: 820,
            border: "1px solid var(--or-500)",
            borderRadius: 16,
            padding: "48px 32px",
            textAlign: "center",
            background:
              "linear-gradient(180deg,rgba(255,139,56,0.1),rgba(255,139,56,0))",
          }}
        >
          <p
            className="text-[var(--or-500)] font-bold mb-3"
            style={{ fontSize: "var(--font-md)" }}
          >
            SUPPLY CHAIN CATALOG
          </p>
          <h3
            className="font-bold text-[var(--gr-900)] leading-[1.3]"
            style={{ fontSize: "var(--font-3xl)", wordBreak: "keep-all" }}
          >
            一站式供应链目录 2026
          </h3>
          <p
            className="mt-5 text-[var(--gr-700)]"
            style={{
              fontSize: "var(--font-md)",
              lineHeight: "var(--lh-md)",
            }}
          >
            涵盖客控 · 门锁 · 门牌 · 照明 · 窗帘 · 电视 · PMS · 床垫 · 卫浴 · 布草等全品类 SKU
            与单价说明，作为采购决策依据。
          </p>
          <Link
            href="/contact?type=download"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--or-500)] text-white font-semibold px-6 py-3 hover:bg-[#e55f00] transition-colors"
            style={{ fontSize: "var(--font-sm)" }}
          >
            登记下载（限酒店行业）
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </FullSection>

      <ServiceGuideStrip
        title="想要完整的供应链报价？把酒店信息留给米林客，专属顾问会输出含全品类 SKU 的方案书。"
        items={[
          {
            tit: "酒店项目咨询",
            href: "/contact?type=owner",
            cta: "提交项目需求",
          },
          {
            tit: "下载供应链目录",
            href: "/contact?type=download",
            cta: "登记下载",
          },
          {
            tit: "战略合作洽谈",
            href: "/partnership/strategic",
            cta: "进入战略合作",
          },
        ]}
      />
    </PageShell>
  );
}
