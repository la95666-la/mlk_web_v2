"use client";

import { useState, FormEvent } from "react";

const inquiryTypes = [
  { value: "owner", label: "酒店业主咨询" },
  { value: "channel", label: "渠道招商加盟" },
  { value: "engineering", label: "工程商 / 设计师合作" },
  { value: "strategic", label: "战略合作伙伴洽谈" },
  { value: "media", label: "媒体合作" },
  { value: "career", label: "加入我们" },
  { value: "other", label: "其它" },
];

type Status = "idle" | "submitting" | "success" | "error";

export function InquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      email: String(data.get("email") || "").trim() || undefined,
      company: String(data.get("company") || "").trim() || undefined,
      type: String(data.get("type") || ""),
      message: String(data.get("message") || "").trim() || undefined,
    };

    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.errors?.[0]?.message || `HTTP ${res.status}`);
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "提交失败，请稍后再试。");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl bg-[var(--bg-light-01)] border border-[var(--nv-700)]/20 p-8">
        <p
          className="text-[var(--nv-700)] font-bold mb-3"
          style={{ fontSize: "var(--font-md)" }}
        >
          THANK YOU
        </p>
        <h3
          className="font-bold text-[var(--gr-900)]"
          style={{ fontSize: "var(--font-2xl)" }}
        >
          已收到您的咨询。
        </h3>
        <p
          className="mt-4 text-[var(--gr-700)] leading-[1.7]"
          style={{ fontSize: "var(--font-md)" }}
        >
          专属顾问会在 1 个工作日内与您联系。如紧急，请拨打销售热线 400-xxx-xxxx。
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--gr-900)] text-white font-semibold px-6 py-3 hover:bg-[var(--nv-700)] transition-colors"
          style={{ fontSize: "var(--font-sm)" }}
        >
          再次提交
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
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

      {status === "error" && (
        <div
          className="md:col-span-2 rounded-md bg-red-50 border border-red-200 px-4 py-3 text-red-700"
          style={{ fontSize: "var(--font-2xs)" }}
        >
          {errorMsg || "提交失败，请稍后再试。"}
        </div>
      )}

      <div className="md:col-span-2 mt-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="rounded-full bg-[var(--gr-900)] hover:bg-[var(--nv-700)] disabled:bg-[var(--gr-300)] disabled:cursor-not-allowed px-10 py-3.5 text-white font-semibold transition-colors"
          style={{ fontSize: "var(--font-sm)" }}
        >
          {status === "submitting" ? "提交中…" : "提交咨询"}
        </button>
      </div>
    </form>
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
