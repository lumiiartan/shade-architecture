"use client";
import { useState, type ReactNode } from "react";
import { useLang } from "@/lib/lang";

const catSq: Record<string, string> = {
  All: "Të gjitha",
  Houses: "Shtëpi",
  Interiors: "Enterierë",
  "Public & housing": "Publike & banim",
};

type Item = { key: string; category: string; small: boolean; node: ReactNode };
const layout = [
  "md:col-span-7", "md:col-span-4 md:col-start-9 md:mt-[11vw]",
  "md:col-span-5", "md:col-span-6 md:col-start-7 md:mt-[7vw]",
  "md:col-span-8 md:col-start-3", 
  "md:col-span-4 md:mt-[6vw]", "md:col-span-7 md:col-start-6",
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
      <div className="mb-[clamp(36px,5vw,80px)] flex flex-wrap gap-x-7 gap-y-1" role="group" aria-label={lang === "sq" ? "Filtro projektet" : "Filter projects"}>
        {["All", ...categories].map((c) => (
          <button key={c} type="button" aria-pressed={c === cat} onClick={() => setCat(c)} className={`min-h-11 cursor-pointer transition-colors ${c === cat ? "" : "text-mute hover:text-ink"}`}>
            <span className={`link ${c === cat ? "" : "quiet"}`}>{lang === "sq" ? (catSq[c] ?? c) : c}</span>
            <sup className="ml-1 text-[0.7em] text-mute">{c === "All" ? items.length : items.filter((i) => i.category === c).length}</sup>
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{lang === "sq" ? `${shown.length} projekte të shfaqura` : `${shown.length} projects shown`}</p>
      <ul className="grid12 items-start gap-y-[clamp(48px,7vw,120px)]">
        {big.map((i, n) => <li key={i.key} className={`col-span-12 ${layout[n % layout.length]}`}>{i.node}</li>)}
      </ul>
      {small.length > 0 && (
        <ul className={`grid gap-x-[var(--gap)] gap-y-[clamp(40px,5vw,80px)] sm:grid-cols-2 lg:grid-cols-3 ${big.length ? "mt-[clamp(64px,9vw,150px)]" : ""}`}>
          {small.map((i) => <li key={i.key}>{i.node}</li>)}
        </ul>
      )}
    </>
  );
}
