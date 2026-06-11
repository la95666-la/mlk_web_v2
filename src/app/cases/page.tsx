import type { Metadata } from "next";
import { PageShell } from "@/components/page/PageShell";
import { PageHeroLite } from "@/components/page/PageHeroLite";
import { FullSection } from "@/components/page/ColumnSection";
import { NewsCardList, ServiceGuideStrip } from "@/components/page/blocks";

export const metadata: Metadata = {
  title: "成功案例 · 米林客 Millink",
  description: "服务全国 18,000+ 家酒店、70 万+ 间客房的米林客成功案例。",
};

const cases = [
  {
    category: "战略合作",
    date: "2020-07-29",
    title: "阿富尔连锁酒店集团战略合作 · 智能化客控全国统一交付",
    href: "/cases/afur",
    gradient: "linear-gradient(135deg,#0b1b3d 0%,#3e74ff 100%)",
  },
  {
    category: "存量改造",
    date: "2025-04-12",
    title: "某省会中高端商务酒店 · 240 间客房 7 天不停业完成上线",
    href: "/cases",
    gradient: "linear-gradient(135deg,#142a5e 0%,#329689 100%)",
  },
  {
    category: "新建一站式",
    date: "2025-02-20",
    title: "西南某高端度假民宿群 · 10 栋别墅一站式智能化交付",
    href: "/cases",
    gradient: "linear-gradient(135deg,#ff730f 0%,#ffba89 100%)",
  },
  {
    category: "标准化复制",
    date: "2025-08-15",
    title: "长三角某中端连锁 · 30+ 门店批量落地客控 + 智能门牌",
    href: "/cases",
    gradient: "linear-gradient(135deg,#3e74ff 0%,#8fb1f1 100%)",
  },
  {
    category: "下沉补位",
    date: "2025-11-10",
    title: "云南古城精品民宿 · 美林客标准包 48 小时极速发货",
    href: "/cases",
    gradient: "linear-gradient(135deg,#4fb200 0%,#9adb6f 100%)",
  },
  {
    category: "总包协同",
    date: "2025-09-30",
    title: "华南某 5A 景区酒店 · 前置介入设计阶段，与总包协同交付",
    href: "/cases",
    gradient: "linear-gradient(135deg,#329689 0%,#6a95ff 100%)",
  },
];

const filters = ["全部", "战略合作", "存量改造", "新建一站式", "标准化复制", "下沉补位", "总包协同"];

export default function CasesPage() {
  return (
    <PageShell lightHero>
      <PageHeroLite
        title="成功案例"
        desc="从单体精品酒店到连锁集团、从城市商务到文旅度假 — 米林客的案例覆盖全国主要业态。"
      />

      <FullSection tone="white">
        {/* board head — count + filter */}
        <div className="flex flex-col-reverse lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <p
            className="text-[var(--gr-500)]"
            style={{ fontSize: "var(--font-sm)" }}
          >
            共 <em className="not-italic text-[var(--or-500)] font-bold">{cases.length}</em> 个案例
          </p>
          <ul className="flex flex-wrap gap-2">
            {filters.map((f, i) => (
              <li key={f}>
                <button
                  type="button"
                  className={`px-4 py-2 rounded-full font-medium border transition-colors ${
                    i === 0
                      ? "bg-[var(--gr-900)] border-[var(--gr-900)] text-white"
                      : "bg-transparent border-[var(--gr-200)] text-[var(--gr-700)] hover:border-[var(--gr-900)] hover:text-[var(--gr-900)]"
                  }`}
                  style={{ fontSize: "var(--font-2xs)" }}
                >
                  {f}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <NewsCardList items={cases} />

        <div
          className="flex items-center justify-center gap-2 mt-16"
          aria-label="pagination"
        >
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
        title="希望您的项目也成为下一个标杆案例？我们派出本地团队，从勘测到交付全程跟进。"
        items={[
          {
            tit: "新建酒店项目",
            href: "/contact?type=new-build",
            cta: "提交需求",
          },
          {
            tit: "存量改造升级",
            href: "/contact?type=retrofit",
            cta: "改造咨询",
          },
          {
            tit: "连锁集团合作",
            href: "/contact?type=chain",
            cta: "集团合作",
          },
        ]}
      />
    </PageShell>
  );
}
