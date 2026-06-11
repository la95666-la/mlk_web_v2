import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageSectionProps {
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  tone?: "white" | "gray" | "blue" | "orange" | "deep";
  align?: "left" | "center";
  children?: ReactNode;
  containerClassName?: string;
}

const toneClasses: Record<NonNullable<PageSectionProps["tone"]>, string> = {
  white: "bg-white text-[var(--gr-900)]",
  gray: "bg-[var(--gr-50)] text-[var(--gr-900)]",
  blue: "bg-[var(--bg-light-01)] text-[var(--gr-900)]",
  orange: "bg-[var(--bg-light-02)] text-[var(--gr-900)]",
  deep: "bg-[var(--gr-900)] text-white",
};

export function PageSection({
  eyebrow,
  title,
  description,
  tone = "white",
  align = "left",
  children,
  containerClassName,
}: PageSectionProps) {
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
      <div className={cn("mx-auto max-w-[1280px]", containerClassName)}>
        {(eyebrow || title || description) && (
          <header
            className={cn(
              "mb-12 md:mb-16",
              align === "center" && "text-center mx-auto max-w-[820px]"
            )}
          >
            {eyebrow && (
              <p className="text-[var(--or-500)] font-semibold tracking-[0.16em] text-[13px]">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2
                className="mt-3 font-bold leading-[1.25]"
                style={{ fontSize: "max(2.4vw, 36px)" }}
              >
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-5 leading-[1.7] text-[var(--gr-700)]" style={{ fontSize: "max(1vw, 16px)" }}>
                {description}
              </p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
