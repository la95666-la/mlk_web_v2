import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

interface CtaBandProps {
  title: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export function CtaBand({
  title,
  description,
  primaryHref = "/contact?type=owner",
  primaryLabel = "获取专属方案",
  secondaryHref = "/contact?type=survey",
  secondaryLabel = "预约免费勘测",
}: CtaBandProps) {
  return (
    <section
      className="relative overflow-hidden text-white"
      style={{
        background:
          "linear-gradient(120deg, #0b1b3d 0%, #1a3473 50%, #3e74ff 100%)",
        paddingTop: "var(--spacing-y-md)",
        paddingBottom: "var(--spacing-y-md)",
        paddingLeft: "var(--spacing-x)",
        paddingRight: "var(--spacing-x)",
      }}
    >
      <div className="mx-auto max-w-[1280px] flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div className="md:max-w-[640px]">
          <h3
            className="font-bold leading-[1.3]"
            style={{ fontSize: "max(2vw, 30px)" }}
          >
            {title}
          </h3>
          {description && (
            <p className="mt-4 text-white/80 leading-[1.7]">{description}</p>
          )}
        </div>
        <div className="flex flex-wrap gap-3 md:flex-shrink-0">
          <Link
            href={primaryHref}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--or-500)] px-6 py-3 text-[15px] font-semibold text-white hover:bg-[#e55f00] transition-colors"
          >
            {primaryLabel}
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
          <Link
            href={secondaryHref}
            className="inline-flex items-center gap-2 rounded-full border border-white/70 px-6 py-3 text-[15px] font-semibold text-white hover:bg-white/10 transition-colors"
          >
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
