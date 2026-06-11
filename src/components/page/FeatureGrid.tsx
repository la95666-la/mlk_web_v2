import { ReactNode } from "react";

interface FeatureItem {
  icon?: ReactNode;
  title: string;
  description: string;
}

export function FeatureGrid({
  items,
  columns = 3,
}: {
  items: FeatureItem[];
  columns?: 2 | 3 | 4;
}) {
  const grid =
    columns === 4
      ? "lg:grid-cols-4"
      : columns === 2
      ? "lg:grid-cols-2"
      : "lg:grid-cols-3";
  return (
    <ul className={`grid grid-cols-1 md:grid-cols-2 ${grid} gap-6`}>
      {items.map((item) => (
        <li
          key={item.title}
          className="rounded-2xl bg-white border border-[var(--gr-100)] p-7 hover:border-[var(--nv-700)] hover:shadow-[0_8px_30px_rgba(62,116,255,0.08)] transition-all"
        >
          {item.icon && (
            <div className="w-11 h-11 rounded-xl bg-[var(--bg-light-01)] grid place-items-center text-[var(--nv-700)] mb-4">
              {item.icon}
            </div>
          )}
          <h3 className="font-bold text-[var(--gr-900)] text-[18px] leading-snug">
            {item.title}
          </h3>
          <p className="mt-3 text-[var(--gr-700)] text-[14px] leading-[1.7]">
            {item.description}
          </p>
        </li>
      ))}
    </ul>
  );
}
