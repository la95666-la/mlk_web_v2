import type { Metadata } from "next";
import { PageShell } from "@/components/page/PageShell";
import { PageHero } from "@/components/page/PageHero";
import { ColumnSection, FullSection } from "@/components/page/ColumnSection";
import {
  ChapterList,
  PerforItem,
  ServiceGuideStrip,
} from "@/components/page/blocks";
import { KnAnchor } from "@/components/page/KnAnchor";

export const metadata: Metadata = {
  title: "关于米林客 · 米林客 Millink",
  description:
    "深圳米林客智能科技有限公司——立足智慧酒店与智能家居的高新技术企业，已服务全国 18,000+ 酒店、70 万+ 客房。",
};

const chapters = [
  {
    chapter: "Chapter 01",
    title: "从硅谷研发起步",
    desc: "2010 年前身团队在美国硅谷组建，奠定物联网与嵌入式技术基础。",
    gradient: "linear-gradient(135deg,#0b1b3d 0%,#3e74ff 100%)",
  },
  {
    chapter: "Chapter 02",
    title: "深圳米林客成立",
    desc: "2015 年 12 月深圳米林客智能科技有限公司成立，落户深圳龙岗坂田。",
    gradient: "linear-gradient(135deg,#3e74ff 0%,#8fb1f1 100%)",
  },
  {
    chapter: "Chapter 03",
    title: "全国分公司布局",
    desc: "2018 年起在郑州、长沙、广州、武汉、成都等 20+ 重点城市设立分公司。",
    gradient: "linear-gradient(135deg,#ff730f 0%,#ffba89 100%)",
  },
  {
    chapter: "Chapter 04",
    title: "战略客户合作",
    desc: "2020 年与阿富尔连锁酒店集团签订战略合作协议，统一交付全国连锁。",
    gradient: "linear-gradient(135deg,#142a5e 0%,#329689 100%)",
  },
  {
    chapter: "Chapter 05",
    title: "国家高新技术企业",
    desc: "2024 年获评国家高新技术企业、科技型中小企业、创新型中小企业。",
    gradient: "linear-gradient(135deg,#329689 0%,#6a95ff 100%)",
  },
  {
    chapter: "Chapter 06",
    title: "酒店全场景平台",
    desc: "2026 年完成业务架构升级，从单一客控厂商升级为酒店全场景一站式供应链平台。",
    gradient: "linear-gradient(135deg,#bc4e00 0%,#ff8b38 100%)",
  },
];

const anchors = [
  { id: "intro", label: "集团简介" },
  { id: "positioning", label: "战略定位" },
  { id: "data", label: "核心数据" },
  { id: "credentials", label: "资质荣誉" },
];

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        title="关于米林客"
        desc={
          <>
            从客控厂商成长为酒店
            <br />
            一站式供应链平台。
          </>
        }
        subDesc="深耕智慧酒店十一年，服务全国 18,000+ 家酒店、70 万+ 间客房。"
        gradient="linear-gradient(120deg,#0b1b3d 0%,#142a5e 55%,#1a3473 100%)"
      />

      <KnAnchor items={anchors} />

      <div id="intro">
        <ColumnSection
          eyebrow="GROUP PROFILE"
          title={<>集团简介 — 以物联网为底盘的高新技术企业</>}
          description="米林客（Millink）取意 Million Link / Million Think — 连接万物，迭代思考。我们以智能客控起步，构建覆盖酒店全品类供应链的平台型企业。"
          tone="white"
        >
          <ChapterList items={chapters} />
        </ColumnSection>
      </div>

      <div id="positioning">
        <ColumnSection
          eyebrow="POSITIONING"
          title="战略定位"
          description="酒店全场景一站式供应链平台 — 从智能客控到全品类供应，米林客一家就够。"
          tone="gray"
        >
          <div className="space-y-20">
            <PerforItem
              title="自研硬件底盘"
              description="智能客控 / 智能门锁 / 智能门牌 / 智能照明 / 智能窗帘 / 智能语音中控 — 全部由米林客自研，掌握核心技术与迭代节奏。"
              rows={[
                { num: "30+", text: "项发明 / 实用新型专利" },
                { num: "14+", text: "项软件著作权" },
                { num: "38+", text: "项注册商标" },
              ]}
            />
            <PerforItem
              title="战略合作生态"
              description="电视、PMS、卫浴、床垫均由行业头部品牌联合定制 SKU，米林客统一交付，让酒店采购一次决策、长期省心。"
              rows={[
                { num: "电视", text: "长虹 × 米林客 / TCL × 米林客" },
                { num: "PMS", text: "同程 × 米林客 / 美团 × 米林客" },
                { num: "卫浴", text: "惠达 × 米林客" },
                { num: "床垫", text: "晚安 × 米林客 / 心之约 × 米林客" },
              ]}
            />
            <PerforItem
              title="后端服务中台"
              description="好帮手品牌承接全国维保、巡检、托管与物资集采复购，构建酒店客户的终生价值闭环。"
              rows={[
                { num: "20+", text: "本地化分公司团队" },
                { num: "24h", text: "全国 SLA 响应" },
                { num: "4h", text: "关键备件可达" },
              ]}
            />
          </div>
        </ColumnSection>
      </div>

      <div id="data">
        <FullSection tone="deep">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6">
            {[
              { v: "18,000+", l: "服务酒店" },
              { v: "70 万+", l: "覆盖客房" },
              { v: "20+", l: "分公司与办事处" },
              { v: "11 年", l: "深耕智慧酒店" },
            ].map((s) => (
              <div key={s.l} className="border-l border-white/30 pl-5">
                <span
                  className="block font-bold leading-none"
                  style={{ fontSize: "var(--font-6xl)" }}
                >
                  {s.v}
                </span>
                <span className="mt-3 block text-white/70 text-[14px]">{s.l}</span>
              </div>
            ))}
          </div>
        </FullSection>
      </div>

      <div id="credentials">
        <ColumnSection
          eyebrow="CREDENTIALS"
          title="资质荣誉"
          description="持续投入研发、坚持合规经营，让信任成为米林客最坚实的底色。"
          tone="white"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8">
            {[
              { t: "国家高新技术企业", d: "证书编号 GR202444208559，2024 / 2025 连续认定" },
              { t: "科技型中小企业", d: "深圳市科技局 2024 年认定" },
              { t: "创新型中小企业", d: "工业和信息化主管部门 2024 年认定" },
              { t: "纳税信用 A 级", d: "2024 年税务机关认定，连续多年保持" },
              { t: "38+ 项商标", d: "米林客 / 博米 / 和美邦 / 美林客 / 朗客 / 嗨林客" },
              { t: "30+ 项专利", d: "涵盖智能家居硬件结构、控制装置等多领域" },
            ].map((c) => (
              <div key={c.t} className="border-t border-[var(--gr-100)] pt-6">
                <h4
                  className="font-bold text-[var(--gr-900)]"
                  style={{ fontSize: "var(--font-xl)" }}
                >
                  {c.t}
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
                  {c.d}
                </p>
              </div>
            ))}
          </div>
        </ColumnSection>
      </div>

      <ServiceGuideStrip
        title="想深入了解米林客？无论采购、合作、加盟，都有专属入口对接。"
        items={[
          {
            tit: "酒店业主咨询",
            desc: "10 分钟内匹配专属顾问，提供方案与免费勘测。",
            href: "/contact?type=owner",
            cta: "提交项目需求",
          },
          {
            tit: "渠道招商加盟",
            desc: "和美邦城市代理体系，区域保护 + 利润测算。",
            href: "/partnership",
            cta: "申请城市代理",
          },
          {
            tit: "战略合作洽谈",
            desc: "面向品牌方 / 工厂方，构建联合方案。",
            href: "/partnership/strategic",
            cta: "洽谈战略合作",
          },
        ]}
      />
    </PageShell>
  );
}
