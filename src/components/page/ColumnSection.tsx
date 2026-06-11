import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ColumnSectionProps {
  /** Left title column content */
  title: ReactNode;
  /** Optional small orange eyebrow label */
  eyebrow?: string;
  /** Description / sub-text under the title */
  description?: ReactNode;
  /** Right content column */
  children: ReactNode;
  /** Background tone */
  tone?: "white" | "gray" | "deep";
  /** Use a narrower title column (33% instead of 41%) */
  small?: boolean;
  /** Add an inline orange-square accent after the H3 (kdnavien micro-detail) */
  accent?: boolean;
}

const toneClasses: Record<NonNullable<ColumnSectionProps["tone"]>, string> = {
  white: "bg-white text-[var(--gr-900)]",
  gray: "bg-[var(--gr-50)] text-[var(--gr-900)]",
  deep: "bg-[var(--gr-900)] text-white",
};

/** kdnavien `.cont-wrap.column` — 41/55 (or 33/55) two-column section */
export function ColumnSection({
  title,
  eyebrow,
  description,
  children,
  tone = "white",
  small = false,
  accent = false,
}: ColumnSectionProps) {
  return (
    <section
      className={cn("relative", toneClasses[tone])}
      style={{
        paddingTop: "var(--spacing-y-lg)",
        paddingBottom: "var(--spacing-y-lg)",
        paddingLeft: "var(--spacing-x)",
        paddingRight: "var(--spacing-x)",
      }}
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12 lg:gap-0">
          <div
            className="lg:flex-shrink-0"
            style={{ width: small ? "33.33334%" : "41.11111%" }}
          >
            <div className="lg:sticky lg:top-[200px]">
              {eyebrow && (
                <p className="text-[var(--or-500)] font-bold mb-1.5" style={{ fontSize: "var(--font-xs)" }}>
                  {eyebrow}
                </p>
              )}
              <h2
                className={cn("font-bold leading-[1.25]", accent && "kn-accent")}
                style={{
                  fontSize: "var(--font-3xl)",
                  wordBreak: "keep-all",
                }}
              >
                {title}
              </h2>
              {description && (
                <p
                  className="mt-6 text-[var(--gr-700)]"
                  style={{
                    fontSize: "var(--font-md)",
                    lineHeight: "var(--lh-md)",
                    wordBreak: "keep-all",
                  }}
                >
                  {description}
                </p>
              )}
            </div>
          </div>
          <div className="lg:flex-shrink-0" style={{ width: "55.55555%" }}>
            {children}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1239px) {
          section > div > div > div:first-child,
          section > div > div > div:last-child {
            width: 100% !important;
          }
        }
      `}</style>
    </section>
  );
}

/** Full-width section (no column split) with same vertical rhythm */
export function FullSection({
  children,
  tone = "white",
  contained = true,
}: {
  children: ReactNode;
  tone?: "white" | "gray" | "deep";
  contained?: boolean;
}) {
  return (
    <section
      className={cn("relative", toneClasses[tone])}
      style={{
        paddingTop: "var(--spacing-y-lg)",
        paddingBottom: "var(--spacing-y-lg)",
        paddingLeft: "var(--spacing-x)",
        paddingRight: "var(--spacing-x)",
      }}
    >
      <div className={cn("mx-auto", contained ? "max-w-[1440px]" : "")}>
        {children}
      </div>
    </section>
  );
}
