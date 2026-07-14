import {
  ArrowRightIcon,
  FacebookIcon,
  InstagramIcon,
  PlusIcon,
  YouTubeIcon,
} from "@/components/icons";
import { MillinkLogo } from "@/components/MillinkLogo";

const utilityLinks = [
  { label: "隐私政策", href: "/privacy-policy", bold: true },
  { label: "服务条款", href: "/terms" },
  { label: "总部位置", href: "/contact" },
  { label: "预约勘测", href: "/contact" },
  { label: "投诉建议", href: "/contact" },
  { label: "供应商入驻", href: "/partnership" },
];

const arrowLinks = [
  { label: "业主咨询入口", href: "/contact" },
  { label: "渠道招商加盟", href: "/partnership" },
];

const snsLinks = [
  {
    name: "微信公众号",
    title: "米林客微信公众号",
    href: "#",
    Icon: FacebookIcon,
  },
  {
    name: "视频号",
    title: "米林客视频号",
    href: "#",
    Icon: YouTubeIcon,
  },
  {
    name: "小红书",
    title: "米林客小红书",
    href: "#",
    Icon: InstagramIcon,
  },
];

export function Footer() {
  return (
    <footer className="bg-[var(--gr-800)] border-t border-[var(--gr-700)] text-white">
      <div
        className="mx-auto max-w-[1440px] py-10 md:py-12"
        style={{
          paddingLeft: "var(--spacing-x)",
          paddingRight: "var(--spacing-x)",
        }}
      >
        {/* Logo area */}
        <div className="flex items-center justify-between gap-4">
          <MillinkLogo variant="light" className="h-[20px] w-auto" />
          <button
            type="button"
            className="flex items-center gap-2 rounded-full border border-[var(--gr-700)] px-4 py-2 text-[15px] font-semibold text-white hover:border-white transition-colors"
            aria-haspopup="dialog"
            aria-expanded={false}
          >
            <span>品牌矩阵</span>
            <PlusIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Menu area */}
        <div className="mt-8 pt-8 border-t border-[var(--gr-700)] flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px]">
            {utilityLinks.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className={`hover:text-[var(--or-500)] transition-colors ${
                    l.bold ? "font-bold" : ""
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap items-center gap-6 text-[15px]">
            {arrowLinks.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:text-[var(--or-500)] transition-colors"
                >
                  <span>{l.label}</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom area */}
        <div className="mt-10 pt-10 md:mt-12 md:pt-0 md:border-t-0 border-t border-[var(--gr-700)] flex flex-col md:flex-row-reverse md:items-end md:justify-between gap-6">
          <div className="flex flex-col items-start md:items-end gap-3">
            <ul className="flex items-center gap-2">
              {snsLinks.map(({ Icon, ...l }) => (
                <li key={l.name}>
                  <a
                    href={l.href}
                    title={l.title}
                    className="grid place-items-center w-8 h-8 rounded-full bg-white/50 text-[var(--gr-800)] hover:bg-white transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                </li>
              ))}
            </ul>
            <ul className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[var(--gr-300)]">
              <li>国家高新技术企业</li>
              <li>·</li>
              <li>科技型中小企业</li>
              <li>·</li>
              <li>纳税信用 A 级</li>
            </ul>
          </div>
          <div className="text-[14px] leading-[1.6] text-[var(--gr-500)]">
            <p className="font-semibold text-white/80">深圳米林客智能科技有限公司</p>
            <address className="mt-1 break-all not-italic">
              深圳市龙岗区坂田街道大发埔社区大发路27号龙璧工业区2栋七层
            </address>
            <p className="mt-1">
              © 2026 Shenzhen Millink Intelligent Technology Co., Ltd. ·
              <a
                href="https://beian.miit.gov.cn"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 hover:text-white transition-colors"
              >
                粤ICP备案
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
