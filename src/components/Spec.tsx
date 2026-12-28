import type { Project } from "@/content/projects";
import { L } from "./L";
import { T } from "./T";

const rows: [keyof Project, string, string][] = [
  ["type", "Type", "Lloji"],
  ["place", "Place", "Vendi"],
  ["area", "Area", "Sipërfaqja"],
  ["year", "Year", "Viti"],
];

/** A project's facts as a small title block: hairline above, label over value. */
export function Spec({ p, className = "" }: { p: Project; className?: string }) {
  const items = rows.filter(([k]) => p[k]);
  return (
    <dl className={`small grid max-w-[460px] grid-cols-2 gap-x-[var(--gap)] gap-y-3 border-t border-line pt-3.5 ${className}`}>
      {items.map(([k, en, sq]) => (
        <div key={k}>
          <dt className="label text-mute"><T en={en} sq={sq} /></dt>
          <dd className="num"><L>{k === "area" ? String(p.area).split(" (")[0] : String(p[k])}</L></dd>
        </div>
      ))}
      {p.status && (
        <div className="col-span-2">
          <dt className="label text-mute"><T en="Status" sq="Statusi" /></dt>
          <dd><L>{p.status}</L></dd>
        </div>
      )}
    </dl>
  );
}
