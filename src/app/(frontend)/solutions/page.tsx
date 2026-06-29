import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page/PageShell";
import { PageHero } from "@/components/page/PageHero";
import { ColumnSection, FullSection } from "@/components/page/ColumnSection";
import { DefNumList, ServiceGuideStrip } from "@/components/page/blocks";
import { ArrowRightIcon } from "@/components/icons";
import { KnAnchor } from "@/components/page/KnAnchor";

export const metadata: Metadata = {
  title: "酒店整体解决方案 · 米林客 Millink",
  description:
    "按酒店类型、按场景两条维度提供一站式方案，覆盖新建交付、智能化改造、单品类升级与节能降耗。",
};

const byType = [
  { title: "中高端商务酒店", desc: "针对差旅人群的高频入住需求，提供客控 + PMS + 电视 + 床品的一体化升级方案。", href: "/solutions/business" },
  { title: "度假 / 文旅酒店", desc: "场景体验为核心 — 氛围照明、自然采光、卫浴升级、私享床品，配合文旅地产联动。", href: "/solutions/resort" },
  { title: "精品民宿", desc: "为单店主提供轻量级标准包：客控 + 门锁 + 智能照明，48 小时极速发货。", href: "/solutions/boutique" },
  { title: "连锁酒店集团", desc: "为头部集团提供统一交付标准、集中管理后台、跨城市维保 SLA，已合作阿富尔。", href: "/solutions/chain" },
  { title: "地产配套酒店", desc: "面向文旅地产 / 商业综合体酒店项目，前置介入设计阶段，与总包协同交付。", href: "/solutions/real-estate" },
];

const byScene = [
  { title: "新建酒店一站式交付", desc: "从图纸到开业的全流程方案：硬件选型 → 现场勘测 → 弱电图设计 → 进场施工 → 调试上线 → 培训交付。", href: "/solutions/new-build" },
  { title: "存量酒店智能化改造", desc: "不停业、不拆墙的改造方案：无线 ZigBee 客控、面板更换、APP 接入，3–7 天单店上线。", href: "/solutions/retrofit" },
  { title: "单品类升级", desc: "电视 / PMS / 床垫 / 卫浴的单点升级方案，可单独采购或组合使用。", href: "/solutions/upgrade" },
  { title: "节能降耗专项", desc: "结合客控离店逻辑 + 智能照明 + 节能空调策略，年电费可节约 15–25%。", href: "/solutions/energy-saving" },
];

const flow = [
  { tit: "需求确认", desc: "了解房型、规模、预算与开业节奏。" },
  { tit: "现场勘测", desc: "免费上门勘测，输出弱电与施工建议。" },
  { tit: "方案定制", desc: "整合自研产品 + 战略生态 SKU，输出方案书与报价单。" },
  { tit: "进场施工", desc: "由本地分公司团队进场，全程对接总包。" },
  { tit: "调试培训", desc: "系统调试 + 运营团队培训 + 标准 SOP 交付。" },
  { tit: "维保托管", desc: "好帮手承接长期 SLA，物资集采复购。" },
];

const anchors = [
  { id: "by-type", label: "按酒店类型" },
  { id: "by-scene", label: "按场景" },
  { id: "flow", label: "交付流程" },
];

function SolutionRow({ title, desc, href }: { title: string; desc: string; href: string }) {
  return (
    <li className="border-b border-[var(--gr-100)] first:border-t">
      <Link
        href={href}
        className="group flex items-start justify-between gap-8 py-8 hover:text-[var(--nv-700)] transition-colors"
      >
        <div className="flex-1">
          <h4
            className="font-bold text-[var(--gr-900)] group-hover:text-[var(--nv-700)]"
            style={{ fontSize: "var(--font-2xl)", wordBreak: "keep-all" }}
          >
            {title}
            <span
              aria-hidden
              className="inline-block w-2 h-2 ml-1 bg-[var(--or-500)] align-top"
            />
          </h4>
          <p
            className="mt-3 text-[var(--gr-700)]"
            style={{
              fontSize: "var(--font-md)",
              lineHeight: "var(--lh-md)",
              wordBreak: "keep-all",
            }}
          >
            {desc}
          </p>
        </div>
        <ArrowRightIcon className="w-6 h-6 flex-shrink-0 mt-2 group-hover:translate-x-1 transition-transform" />
      </Link>
    </li>
  );
}

export default function SolutionsPage() {
  return (
    <PageShell>
      <PageHero
        title="酒店整体解决方案"
        desc={
          <>
            按酒店类型 × 按场景，
            <br />
            提供一站式整体方案。
          </>
        }
        subDesc="米林客整合自研硬件与战略合作生态，从客控、门锁、电视、PMS 到床品、卫浴、照明，为不同业态的酒店项目提供量身定制的整体方案。"
        gradient="linear-gradient(120deg,#000c1b 0%,#020e24 55%,#000a18 100%)"
      />

      <KnAnchor items={anchors} />

      <div id="by-type">
        <ColumnSection
          eyebrow="BY HOTEL TYPE"
          title="按酒店类型"
          description="无论您是单体精品民宿，还是头部连锁集团，米林客都准备了对应的标准方案与本地化交付团队。"
          tone="white"
        >
          <ul>
            {byType.map((s) => (
              <SolutionRow key={s.title} {...s} />
            ))}
          </ul>
        </ColumnSection>
      </div>

      <div id="by-scene">
        <ColumnSection
          eyebrow="BY SCENARIO"
          title="按场景"
          description="新建、改造、单品升级、节能降耗 — 四种典型场景的成熟方案与落地节奏。"
          tone="gray"
        >
          <ul>
            {byScene.map((s) => (
              <SolutionRow key={s.title} {...s} />
            ))}
          </ul>
        </ColumnSection>
      </div>

      <div id="flow">
        <ColumnSection
          eyebrow="DELIVERY FLOW"
          title="交付流程"
          description="米林客的一站式交付，确保每一个酒店项目按时、按质、按预算落地。从需求到运维全链路 SOP。"
          tone="white"
        >
          <DefNumList items={flow} />
        </ColumnSection>
      </div>

      <FullSection tone="deep">
        <div className="text-center mx-auto max-w-[900px]">
          <p
            className="text-[var(--or-500)] font-bold mb-3 tracking-[0.16em]"
            style={{ fontSize: "var(--font-xs)" }}
          >
            ONE TEAM · ONE DELIVERY
          </p>
          <h3
            className="text-white font-bold leading-[1.3]"
            style={{ fontSize: "var(--font-3xl)", wordBreak: "keep-all" }}
          >
            一份方案 · 一支团队 · 一站式交付
          </h3>
          <p
            className="mt-6 text-white/75"
            style={{
              fontSize: "var(--font-md)",
              lineHeight: "var(--lh-md)",
              wordBreak: "keep-all",
            }}
          >
            把硬件、SKU、施工、调试、培训、维保 — 酒店项目需要的全部能力，都收敛到一份米林客方案里。
          </p>
        </div>
      </FullSection>

      <ServiceGuideStrip
        title="把您的酒店项目交给米林客？专业顾问 1 个工作日内对接。"
        items={[
          {
            tit: "新建项目",
            desc: "正在规划新酒店？",
            href: "/contact?type=new-build",
            cta: "新建项目咨询",
          },
          {
            tit: "存量改造",
            desc: "想做智能化升级？",
            href: "/contact?type=retrofit",
            cta: "改造项目咨询",
          },
          {
            tit: "节能专项",
            desc: "希望降低能耗成本？",
            href: "/contact?type=energy",
            cta: "节能方案咨询",
          },
        ]}
      />
    </PageShell>
  );
}
