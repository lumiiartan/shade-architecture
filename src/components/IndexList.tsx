"use client";
import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";
import { useLang } from "@/lib/lang";
import { Go } from "./Go";

export type Row = { slug: string; name: string; type: string; place: string; year: number; area?: string; image: StaticImageData; sq: { name: string; type: string; place: string } };

/** Every project as one line of text. With a mouse, its image follows the pointer. */
export function IndexList({ rows }: { rows: Row[] }) {
  const [on, setOn] = useState<number | null>(null);
  const sq = useLang() === "sq";
  const box = useRef<HTMLDivElement>(null);
  const seen = useRef(new Set<number>());
  if (on !== null) seen.current.add(on);
  return (
    <div
      onPointerMove={(e) => { if (box.current && e.pointerType === "mouse") box.current.style.transform = `translate3d(${Math.min(e.clientX + 28, innerWidth - 380)}px,${Math.min(Math.max(e.clientY - 130, 12), innerHeight - 270)}px,0)`; }}
      onPointerLeave={() => setOn(null)}
    >
      <ul>
        {rows.map((r, i) => (
          <li key={r.slug} className="border-t border-line last:border-b" onPointerEnter={(e) => { if (e.pointerType === "mouse") setOn(i); }}>
            <Go href={`/projects/${r.slug}`} className={`grid grid-cols-[1fr_auto] items-baseline gap-x-[var(--gap)] py-3.5 transition-opacity duration-300 md:grid-cols-12 ${on !== null && on !== i ? "opacity-40" : ""}`}>
              <span className="t3 transition-[translate] duration-500 ease-[var(--out)] md:col-span-5 [a:hover>&]:translate-x-[0.2em]">{sq ? r.sq.name : r.name}</span>
              <span className="small hidden text-mute md:col-span-2 md:block">{sq ? r.sq.type : r.type}</span>
              <span className="small order-last col-span-2 text-mute md:order-none md:col-span-3">{sq ? r.sq.place : r.place}</span>
              <span className="small num hidden text-mute md:block">{r.area?.split(" (")[0]}</span>
              <span className="small num text-right text-mute">{r.year}</span>
            </Go>
          </li>
        ))}
      </ul>
      <div ref={box} aria-hidden className="pointer-events-none fixed top-0 left-0 z-30 hidden w-[340px] md:block">
        <div className="relative aspect-[4/3] overflow-hidden transition-[clip-path] duration-500 ease-[var(--out)]" style={{ clipPath: on === null ? "inset(50% 0 50% 0)" : "inset(0)" }}>
          {rows.map((r, i) => seen.current.has(i) && (
            <Image key={r.slug} src={r.image} alt="" fill sizes="340px" quality={72} className="object-cover transition-opacity duration-300" style={{ opacity: i === on ? 1 : 0 }} />
          ))}
        </div>
      </div>
    </div>
  );
}
