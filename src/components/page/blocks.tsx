import { ReactNode } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

/* =====================================================================
   ChapterList — kdnavien `.about-chapter .chapter-list`
   Staggered 2-up image+caption grid; every 2nd item pushed down 120px
   ===================================================================== */
interface ChapterItem {
  chapter: string;          // e.g. "Chapter 01"
  title?: string;           // optional bold mini-title
  desc: ReactNode;
  imageUrl?: string;        // gradient block if absent
  gradient?: string;
}

export function ChapterList({ items }: { items: ChapterItem[] }) {
  return (
    <ul className="flex flex-wrap -mx-3 -mt-12 lg:-mx-5 lg:-mt-20">
      {items.map((it, i) => (
        <li
          key={i}
          className="w-full lg:w-1/2 px-3 lg:px-5 pt-12 lg:pt-20"
          style={{ marginTop: i % 2 === 1 ? 120 : 0 }}
        >
          <p
            className="font-bold text-[var(--gr-200)]"
            style={{ fontSize: "var(--font-2xl)" }}
          >
            {it.chapter}
          </p>
          {it.title && (
            <h4
              className="mt-6 font-bold text-[var(--gr-900)]"
              style={{ fontSize: "var(--font-xl)" }}
            >
              {it.title}
            </h4>
          )}
          <p
            className="mt-6 text-[var(--gr-900)] leading-[1.7]"
            style={{
              fontSize: "var(--font-md)",
              wordBreak: "keep-all",
            }}
          >
            {it.desc}
          </p>
          <div
            className="mt-6 aspect-[16/10] w-full overflow-hidden"
            style={{
              background:
                it.gradient ||
                "linear-gradient(135deg,var(--bg-light-01) 0%,var(--gr-100) 100%)",
              backgroundImage: it.imageUrl ? `url('${it.imageUrl}')` : undefined,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        </li>
      ))}
    </ul>
  );
}

/* =====================================================================
   AffiliatesList — kdnavien `.affiliates-list`
   Light-grey rectangular cards, tiny centered logo, paragraph below
   ===================================================================== */
interface AffiliateItem {
  name: string;
  english?: string;
  desc: string;
  href?: string;
  logo?: ReactNode;
  accent?: string;  // gradient strip color
}

export function AffiliatesList({ items }: { items: AffiliateItem[] }) {
  return (
    <ul className="flex flex-wrap -mx-3 -mb-6">
      {items.map((it) => {
        const inner = (
          <>
            <div
              className="relative w-full grid place-items-center overflow-hidden"
              style={{
                paddingTop: "51.546%",
                backgroundColor: "#fafafa",
              }}
            >
              <div className="absolute inset-0 grid place-items-center">
                {it.logo ?? (
                  <div className="flex items-baseline gap-2">
                    <span
                      aria-hidden
                      className="inline-block w-3 h-3 rounded-full"
                      style={{ background: it.accent || "var(--nv-700)" }}
                    />
                    <span className="font-bold text-[var(--gr-900)] text-[20px] tracking-wide">
                      {it.name}
                    </span>
                  </div>
                )}
              </div>
            </div>
            <div className="mt-4">
              {it.english && (
                <p className="text-[var(--gr-500)] text-[13px] tracking-[0.12em] uppercase">
                  {it.english}
                </p>
              )}
              <p
                className="mt-2 text-[var(--gr-700)]"
                style={{
                  fontSize: "16px",
                  lineHeight: "var(--lh-sm)",
                  letterSpacing: "-0.01em",
                  wordBreak: "keep-all",
                }}
              >
                {it.desc}
              </p>
            </div>
          </>
        );
        return (
          <li key={it.name} className="w-full md:w-1/2 px-3 pb-6">
            {it.href ? (
              <Link href={it.href} className="block group">
                {inner}
              </Link>
            ) : (
              inner
            )}
          </li>
        );
      })}
    </ul>
  );
}

/* =====================================================================
   PerforItem — kdnavien `.about-perfor .perfor-item`
   Title + desc + ordered rows with grey-bordered separators
   ===================================================================== */
interface PerforRow {
  num: string;
  text: ReactNode;
}

export function PerforItem({
  title,
  description,
  rows,
}: {
  title: string;
  description?: ReactNode;
  rows: PerforRow[];
}) {
  return (
    <div className="flex flex-col">
      <h4
        className="font-bold text-[var(--gr-900)]"
        style={{ fontSize: "var(--font-2xl)" }}
      >
        {title}
      </h4>
      {description && (
        <p
          className="mt-4 text-[var(--gr-700)]"
          style={{
            fontSize: "var(--font-md)",
            lineHeight: "var(--lh-md)",
            wordBreak: "keep-all",
          }}
        >
          {description}
        </p>
      )}
      <ul className="mt-6">
        {rows.map((r, i) => (
          <li
            key={i}
            className="flex items-baseline py-5 border-b border-[var(--gr-100)]"
          >
            <span
              className="flex-shrink-0 font-bold text-[var(--gr-200)]"
              style={{
                minWidth: 64,
                fontSize: "var(--font-md)",
                lineHeight: "var(--lh-md)",
              }}
            >
              {r.num}
            </span>
            <span
              className="text-[var(--gr-900)]"
              style={{
                fontSize: "var(--font-md)",
                lineHeight: "var(--lh-md)",
                wordBreak: "keep-all",
              }}
            >
              {r.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* =====================================================================
   BrandValueList — kdnavien `.brand-value-list`
   Stacked rows separated by top/bottom borders
   ===================================================================== */
interface BrandValueItem {
  label: string;        // english/orange eyebrow
  title: string;
  desc: ReactNode;
}

export function BrandValueList({ items }: { items: BrandValueItem[] }) {
  return (
    <ul className="border-y border-[var(--gr-100)]">
      {items.map((it, i) => (
        <li
          key={i}
          className={cn(
            "py-7 lg:py-8",
            i !== items.length - 1 && "border-b border-[var(--gr-100)]"
          )}
        >
          <p
            className="text-[var(--or-500)] font-bold mb-1.5"
            style={{ fontSize: "var(--font-md)" }}
          >
            {it.label}
          </p>
          <h4
            className="font-bold text-[var(--gr-900)] mb-3"
            style={{ fontSize: "var(--font-2xl)" }}
          >
            {it.title}
          </h4>
          <p
            className="text-[var(--gr-700)]"
            style={{
              fontSize: "var(--font-md)",
              lineHeight: "var(--lh-md)",
              wordBreak: "keep-all",
            }}
          >
            {it.desc}
          </p>
        </li>
      ))}
    </ul>
  );
}

/* =====================================================================
   BrandMessageRow — kdnavien `.brand-message-list`
   3 orange-outlined pill cards in a row
   ===================================================================== */
export function BrandMessageRow({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col lg:flex-row gap-3 lg:gap-6">
      {items.map((msg, i) => (
        <li
          key={i}
          className="flex items-center justify-center text-center px-5 py-6 lg:py-8"
          style={{
            color: "var(--or-500)",
            fontSize: "var(--font-sm)",
            fontWeight: 500,
            lineHeight: "var(--lh-sm)",
            border: "1px solid var(--or-500)",
            borderRadius: 12,
            background:
              "linear-gradient(180deg,rgba(255,139,56,0.1),rgba(255,139,56,0))",
            flex: "1 1 0",
            minHeight: 160,
            wordBreak: "keep-all",
          }}
        >
          {msg}
        </li>
      ))}
    </ul>
  );
}

/** Slogan capsule under .brand-message-list */
export function BrandSlogan({
  slogan,
  text,
}: {
  slogan: string;
  text: string;
}) {
  return (
    <div
      className="flex flex-col gap-1 text-center mt-6"
      style={{
        borderRadius: 12,
        backgroundColor: "#fafafa",
        padding: "30px 16px",
      }}
    >
      <p style={{ color: "var(--gr-900)", fontSize: 20, fontWeight: 600 }}>
        {slogan}
      </p>
      <p
        className="text-[var(--gr-700)]"
        style={{ fontSize: "var(--font-sm)", lineHeight: 1.5 }}
      >
        {text}
      </p>
    </div>
  );
}

/* =====================================================================
   PillarList — kdnavien `.pillar-list` (3-up grey cards with numbered items)
   ===================================================================== */
interface PillarItem {
  tit: string;
  sub: string;
  items: string[];
  icon?: ReactNode;
}

export function PillarList({ items }: { items: PillarItem[] }) {
  return (
    <ul className="flex flex-wrap -mx-3 -mt-6">
      {items.map((p, i) => (
        <li
          key={i}
          className="w-full md:w-1/2 lg:w-1/3 px-3 pt-6 flex"
        >
          <div
            className="flex flex-col justify-between items-start w-full"
            style={{ padding: 32, backgroundColor: "var(--gr-50)" }}
          >
            <div>
              <p
                className="text-[var(--or-500)] font-bold"
                style={{ fontSize: "var(--font-xs)" }}
              >
                {p.tit}
              </p>
              <h5
                className="mt-3 font-bold text-[var(--gr-900)]"
                style={{ fontSize: "var(--font-xl)" }}
              >
                {p.sub}
              </h5>
              <ul className="mt-6 space-y-2">
                {p.items.map((line, j) => (
                  <li
                    key={j}
                    className="flex items-start"
                    style={{
                      fontSize: "var(--font-md)",
                      lineHeight: "var(--lh-md)",
                      wordBreak: "keep-all",
                    }}
                  >
                    <span
                      className="flex-shrink-0 mr-3 font-bold text-[var(--gr-200)]"
                      style={{ minWidth: 18 }}
                    >
                      {String(j + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[var(--gr-700)]">{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            {p.icon && (
              <div
                className="mt-8 ml-auto"
                style={{ width: 56, height: 56 }}
              >
                {p.icon}
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

/* =====================================================================
   NewsCardList — kdnavien `.card-list.card.news`
   3-up cards with image + category + title + date
   ===================================================================== */
interface NewsCard {
  category: string;
  date: string;
  title: string;
  href: string;
  gradient?: string;
}

export function NewsCardList({ items }: { items: NewsCard[] }) {
  return (
    <ul className="flex flex-wrap -mx-3 -mb-10">
      {items.map((n) => (
        <li key={n.title} className="w-full md:w-1/2 lg:w-1/3 px-3 pb-10">
          <Link href={n.href} className="group block">
            <div
              className="relative w-full overflow-hidden mb-5"
              style={{
                paddingTop: "58.07%",
                background:
                  n.gradient ||
                  "linear-gradient(135deg,var(--bg-light-01) 0%,var(--gr-100) 100%)",
              }}
            />
            <span
              className="inline-block px-2.5 py-1 rounded text-[var(--nv-700)] bg-[var(--bg-light-01)] font-semibold"
              style={{ fontSize: 12 }}
            >
              {n.category}
            </span>
            <h4
              className="mt-3 font-bold text-[var(--gr-900)] group-hover:text-[var(--nv-700)] transition-colors"
              style={{
                fontSize: "var(--font-lg)",
                lineHeight: "var(--lh-md)",
                wordBreak: "keep-all",
                minHeight: "calc(var(--lh-md) * 2em)",
              }}
            >
              {n.title}
            </h4>
            <p
              className="mt-3 text-[var(--gr-500)]"
              style={{ fontSize: "var(--font-xs)" }}
            >
              {n.date}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* =====================================================================
   DefInfoList — kdnavien `.def-info-list` (full-bleed bordered rows with orange accent)
   ===================================================================== */
export function DefInfoList({
  items,
}: {
  items: { tit: string; desc: ReactNode }[];
}) {
  return (
    <ul>
      {items.map((it, i) => (
        <li
          key={i}
          className="py-10 first:pt-0 border-b border-[var(--gr-100)]"
        >
          <h4
            className="font-bold text-[var(--gr-900)]"
            style={{ fontSize: "var(--font-2xl)" }}
          >
            {it.tit}
            <span
              aria-hidden
              className="inline-block w-2 h-2 ml-1 bg-[var(--or-500)] align-top"
            />
          </h4>
          <div
            className="mt-4 text-[var(--gr-700)]"
            style={{
              fontSize: "var(--font-md)",
              lineHeight: "var(--lh-md)",
              wordBreak: "keep-all",
            }}
          >
            {it.desc}
          </div>
        </li>
      ))}
    </ul>
  );
}

/* =====================================================================
   DefNumList — kdnavien `.def-num-list` (numbered metric/SLA rows)
   ===================================================================== */
export function DefNumList({
  items,
}: {
  items: { tit: string; desc: ReactNode }[];
}) {
  return (
    <ul>
      {items.map((it, i) => (
        <li
          key={i}
          className="flex items-stretch gap-6 py-7 first:pt-0 border-b border-[var(--gr-100)]"
        >
          <span
            className="flex-shrink-0 text-[var(--or-500)] font-bold tabular-nums"
            style={{ fontSize: "var(--font-2xl)" }}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h4
              className="font-bold text-[var(--gr-900)]"
              style={{ fontSize: "var(--font-2xl)" }}
            >
              {it.tit}
            </h4>
            <div
              className="mt-2 text-[var(--gr-700)]"
              style={{
                fontSize: "var(--font-md)",
                lineHeight: "var(--lh-md)",
                wordBreak: "keep-all",
              }}
            >
              {it.desc}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

/* =====================================================================
   TalentWelfareGrid — 3-up icon cards (kdnavien `.talent-welfare`)
   ===================================================================== */
export function TalentWelfareGrid({
  items,
}: {
  items: { tit: string; desc: string; icon?: ReactNode }[];
}) {
  return (
    <ul className="flex flex-wrap -mx-5 -mt-12">
      {items.map((it, i) => (
        <li
          key={i}
          className="w-full md:w-1/2 lg:w-1/3 px-5 pt-12"
        >
          {it.icon && (
            <div
              className="mb-6 inline-flex items-center justify-center bg-[var(--bg-light-01)] text-[var(--nv-700)] rounded-xl"
              style={{ width: 64, height: 64 }}
            >
              {it.icon}
            </div>
          )}
          <h4
            className="font-bold text-[var(--gr-900)]"
            style={{ fontSize: "var(--font-xl)" }}
          >
            {it.tit}
          </h4>
          <p
            className="mt-3 text-[var(--gr-700)]"
            style={{
              fontSize: "var(--font-md)",
              lineHeight: "var(--lh-md)",
              wordBreak: "keep-all",
            }}
          >
            {it.desc}
          </p>
        </li>
      ))}
    </ul>
  );
}

/* =====================================================================
   ServiceGuideStrip — kdnavien `.service-guide` (near-black CTA strip at page foot)
   ===================================================================== */
export function ServiceGuideStrip({
  title,
  items,
}: {
  title: string;
  items: { tit: string; desc?: string; href: string; cta: string }[];
}) {
  return (
    <section
      className="text-white"
      style={{
        backgroundColor: "var(--gr-900)",
        paddingTop: "var(--spacing-y-lg)",
        paddingBottom: "var(--spacing-y-lg)",
        paddingLeft: "var(--spacing-x)",
        paddingRight: "var(--spacing-x)",
      }}
    >
      <div className="mx-auto max-w-[1440px]">
        <h3
          className="font-bold leading-[1.3]"
          style={{ fontSize: "var(--font-3xl)", wordBreak: "keep-all" }}
        >
          {title}
        </h3>
        <ul className="mt-10 flex flex-wrap -mx-3 -mb-6">
          {items.map((it, i) => (
            <li key={i} className="w-full md:w-1/2 lg:w-1/3 px-3 pb-6 flex">
              <Link
                href={it.href}
                className="flex flex-col justify-between flex-1 p-7"
                style={{ backgroundColor: "#2a2a2a" }}
              >
                <div>
                  <h4 className="font-bold" style={{ fontSize: "var(--font-xl)" }}>
                    {it.tit}
                  </h4>
                  {it.desc && (
                    <p
                      className="mt-3 text-white/70"
                      style={{
                        fontSize: "var(--font-sm)",
                        lineHeight: "var(--lh-sm)",
                      }}
                    >
                      {it.desc}
                    </p>
                  )}
                </div>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-[15px]">
                  {it.cta}
                  <ArrowRightIcon className="w-4 h-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* =====================================================================
   HistoryYearItem — kdnavien `.history-list .year-item` (sticky year + months)
   ===================================================================== */
interface HistoryMonth {
  month: string;          // "12月"
  items: ReactNode[];
}

export function HistoryYearItem({
  year,
  caption,
  months,
}: {
  year: string;
  caption?: string;
  months: HistoryMonth[];
}) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12 lg:gap-0 mt-20 lg:mt-40">
      <div className="lg:w-[41.11%] flex-shrink-0">
        <div className="lg:sticky lg:top-[200px]">
          <h3
            className="font-extrabold text-[var(--gr-900)] leading-none"
            style={{ fontSize: "var(--font-6xl)" }}
          >
            {year}
          </h3>
          {caption && (
            <p
              className="mt-6 text-[var(--gr-500)]"
              style={{ fontSize: "var(--font-sm)" }}
            >
              {caption}
            </p>
          )}
        </div>
      </div>
      <div className="lg:w-[55.55%] flex-shrink-0">
        <ul>
          {months.map((m, i) => (
            <li
              key={i}
              className={cn(
                "relative flex items-stretch pl-12 lg:pl-16",
                i !== 0 && "mt-12 lg:mt-16"
              )}
            >
              <span
                aria-hidden
                className="absolute top-2.5 left-0.5 z-10 w-5 h-5 rounded-full bg-white"
                style={{ border: "5px solid var(--or-500)" }}
              />
              {i !== months.length - 1 && (
                <span
                  aria-hidden
                  className="absolute top-7 left-3 bottom-[-3rem] lg:bottom-[-4rem] w-px bg-[var(--gr-100)]"
                />
              )}
              <span
                className="font-bold flex-shrink-0 pr-7 text-[var(--gr-900)]"
                style={{ minWidth: 120, fontSize: "var(--font-2xl)" }}
              >
                {m.month}
              </span>
              <ul className="flex flex-col gap-2">
                {m.items.map((it, j) => (
                  <li
                    key={j}
                    className="text-[var(--gr-700)]"
                    style={{
                      fontSize: "var(--font-md)",
                      lineHeight: "var(--lh-md)",
                      wordBreak: "keep-all",
                    }}
                  >
                    {it}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
