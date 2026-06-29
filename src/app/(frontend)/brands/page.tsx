import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page/PageShell";
import { PageHero } from "@/components/page/PageHero";
import { ColumnSection, FullSection } from "@/components/page/ColumnSection";
import { AffiliatesList, ServiceGuideStrip } from "@/components/page/blocks";

export const metadata: Metadata = {
  title: "品牌矩阵 · 米林客 Millink",
  description:
    "米林客 / 和美邦 / 美林客 / 好帮手 — 一个集团，四个品牌，覆盖不同市场分层。",
};

const brands = [
  {
    name: "米林客",
    english: "MILLINK · FLAGSHIP",
    desc: "面向中高端商务、文旅与连锁酒店的旗舰品牌，主推「自研硬件 + 战略合作生态」一站式整体方案，由集团总部直接交付。承担集团 80% 业务体量与利润底盘。",
    accent: "#3e74ff",
  },
  {
    name: "和美邦",
    english: "HEMEIBANG · CHANNEL",
    desc: "城市代理招商体系，区域保护、培训认证、返点激励、总部背书四位一体，已覆盖郑州、长沙、广州、武汉等 20+ 重点城市。负责集团下沉渠道扩张。",
    accent: "#ff730f",
  },
  {
    name: "美林客",
    english: "MEILINKE · VALUE",
    desc: "面向县域市场与单体快改酒店，「客控 + 门锁 + 照明」标准包 48 小时发货、3 天完成单店智能化改造，对标主品牌 60% 价格。极致性价比下沉补位。",
    accent: "#4fb200",
  },
  {
    name: "好帮手",
    english: "HAOBANGSHOU · SERVICE",
    desc: "全国 20+ 本地化服务团队 · SLA 24 小时响应 · 关键备件 4 小时可达。承接售后维保、定期巡检、年度托管与物资集采复购，构建客户终生价值闭环。",
    accent: "#1444a0",
  },
];

export default function BrandsPage() {
  return (
    <PageShell>
      <PageHero
        title="品牌矩阵"
        desc={
          <>
            一个集团，四个品牌，
            <br />
            覆盖中高端到下沉、新建到运维。
          </>
        }
        subDesc="米林客集团以品牌矩阵服务不同市场分层 — 米林客承接高端直营，和美邦深耕渠道下沉，美林客提供极致性价比补位，好帮手承接后端服务与长期维保。"
        gradient="linear-gradient(120deg,#0b1b3d 0%,#1a3473 50%,#3e74ff 100%)"
      />

      <ColumnSection
        eyebrow="GROUP STRUCTURE"
        title={
          <>
            集团旗下
            <br />
            四个品牌的协作。
          </>
        }
        description="米林客主品牌占据约 80% 的集团权重，其它 3 品牌承担专属市场分层。点击任一品牌进入专区。"
        tone="white"
      >
        <AffiliatesList items={brands} />
      </ColumnSection>

      <FullSection tone="gray">
        <div className="text-center mx-auto max-w-[820px]">
          <p
            className="text-[var(--or-500)] font-bold mb-3"
            style={{ fontSize: "var(--font-md)" }}
          >
            ONE GROUP · FOUR BRANDS
          </p>
          <h3
            className="font-bold text-[var(--gr-900)] leading-[1.3]"
            style={{ fontSize: "var(--font-3xl)", wordBreak: "keep-all" }}
          >
            自研产品作底盘，生态合作做延展，服务网络兜后端。
          </h3>
          <p
            className="mt-6 text-[var(--gr-700)]"
            style={{
              fontSize: "var(--font-md)",
              lineHeight: "var(--lh-md)",
              wordBreak: "keep-all",
            }}
          >
            从硬件到 SKU，从交付到运维 — 米林客集团把酒店生意需要的能力，都装进这四个品牌里。
          </p>
          <Link
            href="/about"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-[var(--nv-700)] text-white font-semibold px-6 py-3 hover:bg-[var(--nv-600)] transition-colors"
            style={{ fontSize: "var(--font-sm)" }}
          >
            了解米林客集团
          </Link>
        </div>
      </FullSection>

      <ServiceGuideStrip
        title="不确定哪个品牌最合适？让专属顾问帮您匹配。"
        items={[
          {
            tit: "酒店项目咨询",
            desc: "我是酒店业主 / 采购总监。",
            href: "/contact?type=owner",
            cta: "进入业主入口",
          },
          {
            tit: "渠道代理加盟",
            desc: "我想成为城市渠道商。",
            href: "/partnership",
            cta: "申请城市代理",
          },
          {
            tit: "战略合作洽谈",
            desc: "我代表品牌方 / 工厂方。",
            href: "/partnership/strategic",
            cta: "洽谈战略合作",
          },
        ]}
      />
    </PageShell>
  );
}
