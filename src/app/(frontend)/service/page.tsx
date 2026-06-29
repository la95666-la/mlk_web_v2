import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page/PageShell";
import { PageHero } from "@/components/page/PageHero";
import { ColumnSection } from "@/components/page/ColumnSection";
import {
  DefInfoList,
  ServiceGuideStrip,
  TalentWelfareGrid,
} from "@/components/page/blocks";
import { ArrowRightIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "服务与支持 · 米林客 Millink",
  description:
    "全国 20+ 分公司构建的本地化服务网络 + 好帮手品牌承接长期维保托管。",
};

const cities = [
  "深圳（总部）", "郑州", "长沙", "广州", "北京", "合肥",
  "贵阳", "长春", "江苏", "浙江", "西安", "南昌",
  "南宁", "武汉", "成都", "济南", "昆明",
];

const offices = ["新疆", "内蒙古", "福建"];

const services = [
  {
    tit: "全国售后维保",
    desc: "本地化团队 24 小时响应，常见故障当天处理；备件库前置部署，关键备件 4 小时可达。",
  },
  {
    tit: "定期巡检",
    desc: "按月 / 季度 / 半年订阅巡检方案，主动发现潜在风险，输出健康度报告。",
  },
  {
    tit: "年度托管",
    desc: "整体托管方案：客控系统、智能门锁、酒店物资统一打包，按年订阅，按月结算。",
  },
  {
    tit: "物资集采复购",
    desc: "床品、卫浴、布草等酒店物资集采复购，依托集团供应链获得行业最优价格。",
  },
];

const faqs = [
  {
    tit: "改造期间需要停业吗？",
    desc: "大部分改造项目无需停业。ZigBee 无线方案无需重新布线，单店 3–7 天完成上线，对客户体验影响极小。",
  },
  {
    tit: "维保 SLA 的响应时间是多少？",
    desc: "全国主要城市 24 小时内响应，备件库前置部署的关键备件 4 小时内可达。SLA 详情见下载中心。",
  },
  {
    tit: "智能客控系统是否支持现有 PMS？",
    desc: "支持。米林客自研客控可与同程、美团及主流 PMS 系统对接，提供成熟联调方案。",
  },
  {
    tit: "全国服务网络覆盖到哪些地区？",
    desc: "深圳总部 + 20+ 分公司 + 新疆、内蒙古、福建等地办事处，覆盖全国主要省份。",
  },
];

const downloads = [
  { title: "智能客控系统手册", type: "PDF · 8.4MB" },
  { title: "智能门锁规格书", type: "PDF · 3.2MB" },
  { title: "酒店全品类供应目录 2026", type: "PDF · 12.6MB" },
  { title: "酒店智能化改造方案书", type: "PDF · 5.8MB" },
  { title: "服务 SLA 与维保政策", type: "PDF · 2.1MB" },
  { title: "渠道商利润测算表", type: "Excel · 0.5MB" },
];

export default function ServicePage() {
  return (
    <PageShell>
      <PageHero
        title="服务与支持"
        desc={
          <>
            全国 20+ 本地团队，
            <br />
            为每一间客房守护长期价值。
          </>
        }
        subDesc="米林客与好帮手品牌协同 — 售前由米林客统一交付，售后由好帮手承接全国维保、巡检、托管与物资集采复购。"
        gradient="linear-gradient(120deg,#0b1b3d 0%,#142a5e 55%,#1a3473 100%)"
      />

      <ColumnSection
        eyebrow="SERVICE NETWORK"
        title={
          <>
            全国服务网络 —
            <br />
            以深圳为总部辐射全国。
          </>
        }
        description="构建本地化的勘测、交付与维保能力，让酒店项目就近响应。"
        tone="white"
      >
        <div>
          <h4
            className="font-bold text-[var(--gr-900)]"
            style={{ fontSize: "var(--font-xl)" }}
          >
            分公司 · 20+ 城
            <span
              aria-hidden
              className="inline-block w-2 h-2 ml-1 bg-[var(--or-500)] align-top"
            />
          </h4>
          <ul className="mt-5 flex flex-wrap gap-2">
            {cities.map((c) => (
              <li
                key={c}
                className="px-3.5 py-2 rounded-full bg-[var(--bg-light-01)] text-[var(--nv-700)] border border-[var(--nv-700)]/15"
                style={{ fontSize: "var(--font-2xs)" }}
              >
                {c}
              </li>
            ))}
          </ul>
          <h4
            className="mt-12 font-bold text-[var(--gr-900)]"
            style={{ fontSize: "var(--font-xl)" }}
          >
            办事处
            <span
              aria-hidden
              className="inline-block w-2 h-2 ml-1 bg-[var(--or-500)] align-top"
            />
          </h4>
          <ul className="mt-5 flex flex-wrap gap-2">
            {offices.map((c) => (
              <li
                key={c}
                className="px-3.5 py-2 rounded-full bg-[var(--bg-light-02)] text-[var(--or-500)] border border-[var(--or-500)]/15"
                style={{ fontSize: "var(--font-2xs)" }}
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </ColumnSection>

      <ColumnSection
        eyebrow="HAOBANGSHOU"
        title="好帮手服务体系"
        description="售后服务专属品牌 — 按服务订阅，按月结算，让酒店运维省心可控。"
        tone="gray"
      >
        <TalentWelfareGrid items={services} />
      </ColumnSection>

      <ColumnSection
        eyebrow="DOWNLOAD CENTER"
        title="下载中心"
        description="登记后下载（限酒店行业 / 渠道商身份） — 全部资料由总部市场部统一更新维护。"
        tone="white"
      >
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {downloads.map((d) => (
            <li key={d.title}>
              <Link
                href="/contact?type=download"
                className="group flex items-center justify-between gap-4 py-5 px-1 border-b border-[var(--gr-100)] hover:bg-[var(--bg-light-01)]/50 transition-colors"
              >
                <div>
                  <h4
                    className="font-semibold text-[var(--gr-900)] group-hover:text-[var(--nv-700)]"
                    style={{ fontSize: "var(--font-md)" }}
                  >
                    {d.title}
                  </h4>
                  <p
                    className="mt-1 text-[var(--gr-500)]"
                    style={{ fontSize: 12 }}
                  >
                    {d.type}
                  </p>
                </div>
                <ArrowRightIcon className="w-5 h-5 text-[var(--gr-500)] group-hover:text-[var(--nv-700)] group-hover:translate-x-1 transition-all" />
              </Link>
            </li>
          ))}
        </ul>
      </ColumnSection>

      <ColumnSection
        eyebrow="FAQ"
        title="常见问题"
        description="没找到答案？欢迎随时联系我们的酒店业主咨询专线。"
        tone="gray"
      >
        <DefInfoList items={faqs} />
      </ColumnSection>

      <ServiceGuideStrip
        title="需要一份针对您酒店的服务报价？留下规模与所在城市，1 个工作日内匹配本地团队。"
        items={[
          { tit: "维保套餐咨询", href: "/contact?type=maintenance", cta: "维保咨询" },
          { tit: "年度托管签约", href: "/contact?type=outsource", cta: "托管咨询" },
          { tit: "物资集采复购", href: "/contact?type=procurement", cta: "采购咨询" },
        ]}
      />
    </PageShell>
  );
}
