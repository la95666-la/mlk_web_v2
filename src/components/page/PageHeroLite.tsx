import { ReactNode } from "react";

interface PageHeroLiteProps {
  title: ReactNode;
  desc?: ReactNode;
}

/** Text-only hero used by listing pages (kdnavien pr-list pattern) */
export function PageHeroLite({ title, desc }: PageHeroLiteProps) {
  return (
    <section
      style={{
        paddingTop: "var(--spacing-y-lg)",
        paddingBottom: "var(--spacing-y-lg)",
        paddingLeft: "var(--spacing-x)",
        paddingRight: "var(--spacing-x)",
      }}
    >
      <div className="mx-auto" style={{ maxWidth: "1200px" }}>
        <h1
          className="font-extrabold text-[var(--gr-900)] leading-[1.1]"
          style={{ fontSize: "var(--font-6xl)" }}
        >
          {title}
        </h1>
        {desc && (
          <p
            className="mt-8 text-[var(--gr-700)]"
            style={{
              fontSize: "var(--font-md)",
              lineHeight: "var(--lh-md)",
              wordBreak: "keep-all",
            }}
          >
            {desc}
          </p>
        )}
      </div>
    </section>
  );
}
