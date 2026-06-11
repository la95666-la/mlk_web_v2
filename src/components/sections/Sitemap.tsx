import Link from "next/link";

interface SitemapColumn {
  title: string;
  href: string;
  /** 1-line description shown beneath the title link */
  desc: string;
  /** Optional in-page anchor list (must point to ids that exist on the page) */
  anchors?: { label: string; hash: string }[];
}

const columns: SitemapColumn[] = [
  {
    title: "关于米林客",
    href: "/about",
    desc: "集团简介 · 战略定位 · 发展历程 · 资质荣誉",
    anchors: [
      { label: "集团简介", hash: "#intro" },
      { label: "战略定位", hash: "#positioning" },
      { label: "核心数据", hash: "#data" },
      { label: "资质荣誉", hash: "#credentials" },
    ],
  },
  {
    title: "解决方案",
    href: "/solutions",
    desc: "按酒店类型 × 按场景，一站式整体方案",
    anchors: [
      { label: "按酒店类型", hash: "#by-type" },
      { label: "按场景", hash: "#by-scene" },
      { label: "交付流程", hash: "#flow" },
    ],
  },
  {
    title: "产品与生态",
    href: "/products",
    desc: "自研客控硬件 + 7 家战略合作生态",
  },
  {
    title: "品牌矩阵",
    href: "/brands",
    desc: "米林客 · 和美邦 · 美林客 · 好帮手",
  },
  {
    title: "成功案例",
    href: "/cases",
    desc: "18,000+ 家酒店、70 万+ 间客房的实战案例",
  },
  {
    title: "新闻资讯",
    href: "/news",
    desc: "公司动态 · 行业洞察 · 展会活动 · 政策解读",
  },
  {
    title: "服务与支持",
    href: "/service",
    desc: "全国 20+ 城本地团队 · SLA 24h",
  },
  {
    title: "合作与生态",
    href: "/partnership",
    desc: "业主 / 渠道 / 工程 / 战略 / 媒体五条入口",
  },
  {
    title: "联系我们",
    href: "/contact",
    desc: "深圳米林客集团总部 · 在线咨询表单",
  },
];

export function Sitemap() {
  return (
    <section
      className="bg-white"
      style={{
        paddingTop: "max(2.5vw, 48px)",
        paddingBottom: "max(3.91vw, 75px)",
      }}
    >
      <nav
        className="mx-auto"
        style={{
          maxWidth: "max(75vw, 1440px)",
          paddingLeft: "var(--spacing-x)",
          paddingRight: "var(--spacing-x)",
        }}
      >
        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-y-10 gap-x-6">
          {columns.map((col, idx) => (
            <li
              key={col.title}
              className={`px-4 lg:px-6 ${
                idx % 3 !== 0 ? "lg:border-l lg:border-[var(--gr-100)]" : ""
              }`}
            >
              <Link
                href={col.href}
                className="block font-bold text-[var(--gr-900)] hover:text-[var(--or-500)] transition-colors"
                style={{ fontSize: "max(0.9375vw, 18px)" }}
              >
                {col.title}
                <span
                  aria-hidden
                  className="inline-block w-2 h-2 ml-1 bg-[var(--or-500)] align-top"
                />
              </Link>
              <p
                className="mt-3 text-[var(--gr-500)] leading-[1.6]"
                style={{
                  fontSize: "var(--font-2xs)",
                  wordBreak: "keep-all",
                }}
              >
                {col.desc}
              </p>
              {col.anchors && (
                <ul
                  className="mt-4 flex flex-wrap gap-x-3 gap-y-1"
                  style={{ fontSize: "var(--font-2xs)" }}
                >
                  {col.anchors.map((a) => (
                    <li key={a.label}>
                      <Link
                        href={`${col.href}${a.hash}`}
                        className="text-[var(--gr-700)] hover:text-[var(--nv-700)] transition-colors"
                      >
                        # {a.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
