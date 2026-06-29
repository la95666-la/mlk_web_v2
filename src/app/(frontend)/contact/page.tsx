import type { Metadata } from "next";
import { PageShell } from "@/components/page/PageShell";
import { PageHeroLite } from "@/components/page/PageHeroLite";
import { ColumnSection } from "@/components/page/ColumnSection";
import { InquiryForm } from "@/components/InquiryForm";

export const metadata: Metadata = {
  title: "联系我们 · 米林客 Millink",
  description: "深圳米林客智能科技有限公司联系方式与在线表单。",
};

const hqRows: { k: string; v: string }[] = [
  { k: "公司全称", v: "深圳米林客智能科技有限公司" },
  { k: "总部地址", v: "深圳市龙岗区坂田街道大发埔社区大发路 27 号龙璧工业区 2 栋七层" },
  { k: "销售热线", v: "400-xxx-xxxx（酒店业主咨询专线）" },
  { k: "渠道招商", v: "400-xxx-xxxx（和美邦渠道专线）" },
  { k: "售后维保", v: "400-xxx-xxxx（好帮手 24h 服务专线）" },
  { k: "商务合作", v: "bd@millink.cn" },
  { k: "媒体联系", v: "pr@millink.cn" },
  { k: "加入我们", v: "hr@millink.cn" },
];

export default function ContactPage() {
  return (
    <PageShell lightHero>
      <PageHeroLite
        title="联系我们"
        desc="选择最贴近您身份的入口 — 专属顾问会在 1 个工作日内回应。"
      />

      <ColumnSection
        eyebrow="HQ INFO"
        title={
          <>
            总部信息 —
            <br />
            深圳龙岗坂田。
          </>
        }
        description="米林客集团总部，研发与生产中心。欢迎预约到访交流。"
        tone="white"
      >
        <table className="w-full">
          <tbody>
            {hqRows.map((r) => (
              <tr key={r.k} className="border-t border-[var(--gr-100)] last:border-b">
                <th
                  scope="row"
                  className="py-5 pr-6 text-left text-[var(--gr-500)] font-medium"
                  style={{ fontSize: "var(--font-sm)", width: 140 }}
                >
                  {r.k}
                </th>
                <td
                  className="py-5 text-[var(--gr-900)] font-medium"
                  style={{
                    fontSize: "var(--font-md)",
                    lineHeight: "var(--lh-md)",
                    wordBreak: "keep-all",
                  }}
                >
                  {r.v}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </ColumnSection>

      <ColumnSection
        eyebrow="INQUIRY FORM"
        title={
          <>
            在线咨询 —
            <br />
            按需求类型分流。
          </>
        }
        description="选择对应业务团队的入口，提交后会写入米林客后台，团队 1 个工作日内回复。"
        tone="gray"
      >
        <InquiryForm />
      </ColumnSection>

      <ColumnSection
        eyebrow="CAREERS"
        title="加入我们"
        description="米林客欢迎研发、产品、销售、交付、运维与品牌岗位的优秀候选人。"
        tone="white"
      >
        <p
          className="text-[var(--gr-700)] leading-[1.7] max-w-[640px]"
          style={{ fontSize: "var(--font-md)", wordBreak: "keep-all" }}
        >
          简历投递：
          <a
            href="mailto:hr@millink.cn"
            className="text-[var(--nv-700)] underline ml-1 font-medium"
          >
            hr@millink.cn
          </a>
          。我们会在 5 个工作日内回复合适的候选人。
        </p>
      </ColumnSection>
    </PageShell>
  );
}
