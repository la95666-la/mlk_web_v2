import type { Metadata } from "next";
import { PageShell } from "@/components/page/PageShell";
import { PageHeroLite } from "@/components/page/PageHeroLite";
import { ColumnSection } from "@/components/page/ColumnSection";

export const metadata: Metadata = {
  title: "联系我们 · 米林客 Millink",
  description: "深圳米林客智能科技有限公司联系方式与在线表单。",
};

const inquiryTypes = [
  { value: "owner", label: "酒店业主咨询" },
  { value: "channel", label: "渠道招商加盟" },
  { value: "engineering", label: "工程商 / 设计师合作" },
  { value: "strategic", label: "战略合作伙伴洽谈" },
  { value: "media", label: "媒体合作" },
  { value: "career", label: "加入我们" },
];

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
        description="选择对应业务团队的入口，我们会在 1 个工作日内回复。"
        tone="gray"
      >
        <form className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field label="姓名" name="name" required />
          <Field label="联系电话" name="phone" required type="tel" />
          <Field label="邮箱" name="email" type="email" />
          <Field label="酒店 / 公司名称" name="company" />

          <div className="md:col-span-2">
            <label
              className="block mb-2 font-semibold text-[var(--gr-700)]"
              style={{ fontSize: "var(--font-2xs)" }}
            >
              需求类型 <span className="text-[var(--or-500)]">*</span>
            </label>
            <select
              className="w-full bg-white border-b border-[var(--gr-900)] py-3 text-[var(--gr-900)] focus:outline-none focus:border-[var(--nv-700)] transition-colors"
              defaultValue=""
              name="type"
              required
              style={{ fontSize: "var(--font-md)" }}
            >
              <option value="" disabled>
                请选择
              </option>
              {inquiryTypes.map((i) => (
                <option key={i.value} value={i.value}>
                  {i.label}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label
              className="block mb-2 font-semibold text-[var(--gr-700)]"
              style={{ fontSize: "var(--font-2xs)" }}
            >
              详细需求
            </label>
            <textarea
              name="message"
              rows={5}
              placeholder="请简要描述您的酒店项目规模、所在城市与具体需求…"
              className="w-full bg-transparent border-b border-[var(--gr-200)] py-3 text-[var(--gr-900)] focus:outline-none focus:border-[var(--nv-700)] transition-colors resize-none"
              style={{ fontSize: "var(--font-md)" }}
            />
          </div>

          <div
            className="md:col-span-2 flex items-center gap-2 text-[var(--gr-500)]"
            style={{ fontSize: 13 }}
          >
            <input type="checkbox" required className="accent-[var(--nv-700)]" />
            <span>
              我已阅读并同意
              <a
                href="/privacy-policy"
                className="underline ml-1 text-[var(--gr-700)] hover:text-[var(--nv-700)]"
              >
                《隐私政策》
              </a>
            </span>
          </div>

          <div className="md:col-span-2 mt-4">
            <button
              type="submit"
              className="rounded-full bg-[var(--gr-900)] hover:bg-[var(--nv-700)] px-10 py-3.5 text-white font-semibold transition-colors"
              style={{ fontSize: "var(--font-sm)" }}
            >
              提交咨询
            </button>
          </div>
        </form>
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

function Field({
  label,
  name,
  required,
  type = "text",
}: {
  label: string;
  name: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <div>
      <label
        className="block mb-2 font-semibold text-[var(--gr-700)]"
        style={{ fontSize: "var(--font-2xs)" }}
      >
        {label}
        {required && <span className="text-[var(--or-500)] ml-1">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full bg-transparent border-b border-[var(--gr-200)] py-3 text-[var(--gr-900)] focus:outline-none focus:border-[var(--nv-700)] transition-colors"
        style={{ fontSize: "var(--font-md)" }}
      />
    </div>
  );
}
