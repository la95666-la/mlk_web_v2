import type { Metadata } from "next";
import { PageShell } from "@/components/page/PageShell";
import { PageHero } from "@/components/page/PageHero";
import { ColumnSection, FullSection } from "@/components/page/ColumnSection";
import {
  AffiliatesList,
  DefNumList,
  ServiceGuideStrip,
} from "@/components/page/blocks";

export const metadata: Metadata = {
  title: "合作与生态 · 米林客 Millink",
  description: "酒店项目咨询、渠道招商加盟、工程商合作、战略合作伙伴洽谈、媒体合作。",
};

const tracks = [
  { tit: "酒店项目咨询", desc: "酒店业主 / 采购决策人入口，专属顾问对接。" },
  { tit: "渠道招商加盟", desc: "城市代理体系，区域保护 · 培训认证 · 利润测算。" },
  { tit: "工程商 / 设计师", desc: "面向系统集成商、设计院、机电承包商。" },
  { tit: "战略合作伙伴", desc: "电视 / PMS / 床垫 / 卫浴 / 布草 / 厨电品牌方。" },
  { tit: "媒体合作", desc: "新闻采访、行业报道、展会联动、内容合作。" },
];

const partners = [
  { name: "长虹", english: "CHANGHONG · TV", desc: "长虹 × 米林客联合定制酒店电视专供 SKU，由米林客统一交付。", accent: "#c8102e" },
  { name: "TCL", english: "TCL · TV", desc: "TCL × 米林客联合方案，覆盖中高端机型与商业显示。", accent: "#0085c3" },
  { name: "同程", english: "LY.COM · PMS", desc: "同程 × 米林客 PMS 联合方案，直连预订与会员渠道。", accent: "#00a4ff" },
  { name: "美团", english: "MEITUAN · PMS", desc: "美团 × 米林客 PMS 联合方案，覆盖美团酒店本地生态。", accent: "#ffc300" },
  { name: "惠达", english: "HUIDA · BATH", desc: "惠达 × 米林客酒店卫浴一站式供应，含洁具 + 五金。", accent: "#0066b3" },
  { name: "晚安", english: "WANAN · BED", desc: "晚安 × 米林客酒店床垫定制方案，覆盖中端到高端。", accent: "#7e1f1f" },
  { name: "心之约", english: "XINZHIYUE · BED", desc: "心之约 × 米林客高端床垫合作，主打文旅度假业态。", accent: "#7e3e7e" },
];

export default function PartnershipPage() {
  return (
    <PageShell>
      <PageHero
        title="合作与生态"
        desc={
          <>
            五条合作入口，
            <br />
            为不同角色专属对接。
          </>
        }
        subDesc="无论您是酒店业主、城市渠道商、工程集成方、品牌合作方还是媒体 — 米林客都准备了独立入口与对应团队。"
        gradient="linear-gradient(120deg,#000c1b 0%,#020e24 55%,#000a18 100%)"
      />

      <ColumnSection
        eyebrow="PARTNERSHIP TRACKS"
        title="五条合作入口"
        description="按身份分流到对应业务团队 — 1 个工作日内回应。"
        tone="white"
      >
        <DefNumList items={tracks} />
      </ColumnSection>

      <ColumnSection
        eyebrow="EXISTING PARTNERS"
        title="现有战略合作伙伴"
        description="米林客已与下列头部品牌建立联合解决方案 — 由米林客统一交付，欢迎更多品牌方加入。"
        tone="gray"
      >
        <AffiliatesList items={partners} />
      </ColumnSection>

      <FullSection tone="deep">
        <div className="text-center mx-auto max-w-[900px] text-white">
          <p
            className="text-[var(--or-500)] font-bold mb-3 tracking-[0.16em]"
            style={{ fontSize: "var(--font-xs)" }}
          >
            STRATEGIC PARTNERS WANTED
          </p>
          <h3
            className="font-bold leading-[1.3]"
            style={{ fontSize: "var(--font-3xl)", wordBreak: "keep-all" }}
          >
            想成为下一位米林客生态伙伴？
          </h3>
          <p
            className="mt-6 text-white/75"
            style={{
              fontSize: "var(--font-md)",
              lineHeight: "var(--lh-md)",
              wordBreak: "keep-all",
            }}
          >
            无论您带来的是品牌、SKU、渠道还是技术 — 米林客都欢迎深度对话。
          </p>
        </div>
      </FullSection>

      <ServiceGuideStrip
        title="选择最匹配的合作入口，米林客团队 1 个工作日内对接。"
        items={[
          { tit: "战略合作洽谈", desc: "品牌方 / 工厂方", href: "/contact?type=strategic", cta: "洽谈战略合作" },
          { tit: "渠道招商加盟", desc: "想做城市代理？", href: "/contact?type=channel", cta: "申请城市代理" },
          { tit: "工程商入驻", desc: "系统集成商欢迎", href: "/contact?type=engineering", cta: "工程商入驻" },
        ]}
      />
    </PageShell>
  );
}
