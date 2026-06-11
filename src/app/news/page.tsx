import type { Metadata } from "next";
import { PageShell } from "@/components/page/PageShell";
import { PageHeroLite } from "@/components/page/PageHeroLite";
import { FullSection } from "@/components/page/ColumnSection";
import { NewsCardList, ServiceGuideStrip } from "@/components/page/blocks";

export const metadata: Metadata = {
  title: "新闻资讯 · 米林客 Millink",
  description: "米林客公司动态、行业洞察、展会活动、政策解读。",
};

const featured = {
  category: "公司动态",
  date: "2026-06-01",
  title: "米林客 2026 战略升级——酒店全场景一站式供应链平台正式发布",
  excerpt:
    "深圳米林客智能科技有限公司宣布完成业务架构升级，从单一智能客控厂商扩展为整合长虹、TCL、同程、美团、惠达、晚安、心之约等头部品牌的酒店全场景一站式供应链平台。",
};

const news = [
  {
    category: "公司动态",
    date: "2026-05-20",
    title: "米林客 × 长虹达成酒店电视战略合作 · 联合定制酒店专供 SKU",
    href: "/news",
    gradient: "linear-gradient(135deg,#c8102e 0%,#ff730f 100%)",
  },
  {
    category: "公司动态",
    date: "2026-05-12",
    title: "米林客 × 同程酒店 PMS 联合方案上线 · 直连预订渠道",
    href: "/news",
    gradient: "linear-gradient(135deg,#00a4ff 0%,#3e74ff 100%)",
  },
  {
    category: "行业洞察",
    date: "2026-04-28",
    title: "2026 智慧酒店趋势 · 从单点智能到全场景供应链",
    href: "/news",
    gradient: "linear-gradient(135deg,#142a5e 0%,#3e74ff 100%)",
  },
  {
    category: "展会活动",
    date: "2026-04-15",
    title: "米林客亮相上海国际酒店及商业空间博览会 · 现场展示全品类方案",
    href: "/news",
    gradient: "linear-gradient(135deg,#329689 0%,#6a95ff 100%)",
  },
  {
    category: "公司动态",
    date: "2026-03-10",
    title: "米林客 × 美团酒店 PMS 战略合作签约 · 深化美团酒店生态",
    href: "/news",
    gradient: "linear-gradient(135deg,#ffc300 0%,#ff730f 100%)",
  },
  {
    category: "政策解读",
    date: "2026-02-25",
    title: "国家高新技术企业认定 2025 年度复审通过 · 研发投入持续加码",
    href: "/news",
    gradient: "linear-gradient(135deg,#0b1b3d 0%,#1444a0 100%)",
  },
];

const filters = ["全部", "公司动态", "行业洞察", "展会活动", "政策解读"];

export default function NewsPage() {
  return (
    <PageShell lightHero>
      <PageHeroLite
        title="新闻资讯"
        desc="跟踪米林客的最新合作、产品发布、行业分析与展会活动。"
      />

      <FullSection tone="white">
        {/* board head */}
        <div className="flex flex-col-reverse lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <p
            className="text-[var(--gr-500)]"
            style={{ fontSize: "var(--font-sm)" }}
          >
            共 <em className="not-italic text-[var(--or-500)] font-bold">{news.length + 1}</em> 条
          </p>
          <ul className="flex flex-wrap gap-2">
            {filters.map((c, i) => (
              <li key={c}>
                <button
                  type="button"
                  className={`px-4 py-2 rounded-full font-medium border transition-colors ${
                    i === 0
                      ? "bg-[var(--gr-900)] border-[var(--gr-900)] text-white"
                      : "bg-transparent border-[var(--gr-200)] text-[var(--gr-700)] hover:border-[var(--gr-900)] hover:text-[var(--gr-900)]"
                  }`}
                  style={{ fontSize: "var(--font-2xs)" }}
                >
                  {c}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Featured */}
        <article className="group grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8 mb-20">
          <div
            className="aspect-[16/10] lg:aspect-auto"
            style={{
              background:
                "linear-gradient(135deg,#0b1b3d 0%,#3e74ff 100%)",
            }}
          />
          <div className="flex flex-col justify-center">
            <div
              className="flex items-center gap-3"
              style={{ fontSize: 12 }}
            >
              <span className="bg-[var(--or-500)] text-white px-2 py-1 rounded font-semibold">
                {featured.category}
              </span>
              <span className="text-[var(--gr-500)]">{featured.date}</span>
            </div>
            <h2
              className="mt-4 font-bold text-[var(--gr-900)] leading-[1.3]"
              style={{ fontSize: "var(--font-2xl)" }}
            >
              {featured.title}
              <span
                aria-hidden
                className="inline-block w-2 h-2 ml-1 bg-[var(--or-500)] align-top"
              />
            </h2>
            <p
              className="mt-4 text-[var(--gr-700)]"
              style={{
                fontSize: "var(--font-md)",
                lineHeight: "var(--lh-md)",
                wordBreak: "keep-all",
              }}
            >
              {featured.excerpt}
            </p>
          </div>
        </article>

        <NewsCardList items={news} />

        <div className="flex items-center justify-center gap-2 mt-16">
          {["1", "2", "3", "›"].map((p, i) => (
            <button
              key={i}
              type="button"
              className={`w-9 h-9 rounded grid place-items-center text-[var(--gr-700)] font-medium hover:text-[var(--gr-900)] ${
                i === 0 ? "font-bold text-[var(--gr-900)]" : ""
              }`}
              style={{ fontSize: "var(--font-xs)" }}
            >
              {p}
            </button>
          ))}
        </div>
      </FullSection>

      <ServiceGuideStrip
        title="关注米林客 — 第一时间获取行业动态与公司新闻。"
        items={[
          { tit: "订阅月刊", desc: "每月一封干货邮件", href: "/contact?type=newsletter", cta: "订阅月刊" },
          { tit: "微信公众号", desc: "@米林客集团", href: "#", cta: "关注公众号" },
          { tit: "媒体合作", desc: "邀请采访 / 联合发布", href: "/contact?type=media", cta: "媒体接洽" },
        ]}
      />
    </PageShell>
  );
}
