"use client";
import { useState, type ReactNode } from "react";
import { useLang } from "@/lib/lang";

const catSq: Record<string, string> = {
  All: "Të gjitha",
  Houses: "Shtëpi",
  Interiors: "Enterierë",
  "Public & housing": "Publike dhe banimi",
};

type Item = { key: string; category: string; small: boolean; node: ReactNode };
const layout = [
  "md:col-span-7", "md:col-span-4 md:col-start-9 md:mt-[6vw]",
  "md:col-span-5", "md:col-span-6 md:col-start-7 md:mt-[4vw]",
  "md:col-span-8 md:col-start-3",
  "md:col-span-4 md:mt-[4vw]", "md:col-span-7 md:col-start-6",
];

/** The archive, set as an uneven wall rather than a grid of equal cards. */
export function ProjectGrid({ items, categories }: { items: Item[]; categories: string[] }) {
  const [cat, setCat] = useState("All");
  const lang = useLang();
  const shown = items.filter((i) => cat === "All" || i.category === cat);
  const big = shown.filter((i) => !i.small);
  const small = shown.filter((i) => i.small);
  return (
    <>
      <div className="mb-[var(--space-s)] flex items-center justify-between gap-x-8 border-y border-line">
        <div className="-mx-[var(--gut)] flex min-w-0 gap-x-[clamp(18px,2.4vw,40px)] overflow-x-auto px-[var(--gut)] whitespace-nowrap [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden" role="group" aria-label={lang === "sq" ? "Filtro projektet" : "Filter projects"}>
          {["All", ...categories].map((c) => (
            <button key={c} type="button" aria-pressed={c === cat} onClick={() => setCat(c)} className={`min-h-12 shrink-0 cursor-pointer text-[0.9375rem] transition-colors ${c === cat ? "" : "text-mute hover:text-ink"}`}>
              <span className={`link ${c === cat ? "" : "quiet"}`}>{lang === "sq" ? (catSq[c] ?? c) : c}</span>
              <sup className="num ml-1 text-[0.65em] text-mute">{c === "All" ? items.length : items.filter((i) => i.category === c).length}</sup>
            </button>
          ))}
        </div>
        <p className="label num hidden text-mute sm:block" aria-hidden>{String(shown.length).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</p>
      </div>
      <p className="sr-only" role="status">{lang === "sq" ? `${shown.length} projekte të shfaqura` : `${shown.length} projects shown`}</p>
      <ul className="grid12 items-start gap-y-[clamp(40px,5vw,88px)]">
        {big.map((i, n) => <li key={i.key} className={`col-span-12 ${layout[n % layout.length]}`}>{i.node}</li>)}
      </ul>
      {small.length > 0 && (
        <ul className={`grid gap-x-[var(--gap)] gap-y-[clamp(36px,4vw,64px)] sm:grid-cols-2 lg:grid-cols-3 ${big.length ? "mt-[var(--space)]" : ""}`}>
          {small.map((i) => <li key={i.key}>{i.node}</li>)}
        </ul>
      )}
    </>
  );
}
