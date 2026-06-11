interface Stat {
  value: string;
  label: string;
}

export function StatStrip({ stats }: { stats: Stat[] }) {
  return (
    <ul className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
      {stats.map((s) => (
        <li
          key={s.label}
          className="border-l border-white/30 pl-5"
        >
          <span
            className="block font-bold text-white leading-none"
            style={{ fontSize: "max(2.2vw, 36px)" }}
          >
            {s.value}
          </span>
          <span className="mt-2 block text-white/70 text-[13px] md:text-[14px]">
            {s.label}
          </span>
        </li>
      ))}
    </ul>
  );
}
