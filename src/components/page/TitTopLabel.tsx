import { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Orange eyebrow label above a sub-section title (kdnavien `.tit-top-label`) */
export function TitTopLabel({
  children,
  size = "sm",
  className,
}: {
  children: ReactNode;
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <p
      className={cn("text-[var(--or-500)] font-bold mb-1.5", className)}
      style={{
        fontSize: size === "md" ? "var(--font-md)" : "var(--font-xs)",
      }}
    >
      {children}
    </p>
  );
}

/** Section sub-title with optional orange-square accent dot */
export function TitH4({
  children,
  accent = true,
  className,
}: {
  children: ReactNode;
  accent?: boolean;
  className?: string;
}) {
  return (
    <h3
      className={cn("font-bold text-[var(--gr-900)] leading-[1.3]", className)}
      style={{ fontSize: "var(--font-2xl)" }}
    >
      {children}
      {accent && (
        <span
          aria-hidden
          className="inline-block w-2 h-2 ml-1 bg-[var(--or-500)] align-top"
        />
      )}
    </h3>
  );
}
