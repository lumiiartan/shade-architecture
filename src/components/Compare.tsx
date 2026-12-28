"use client";
import Image, { type StaticImageData } from "next/image";
import { useRef, type CSSProperties } from "react";
import { useLang } from "@/lib/lang";

/** Drag between two photographs of the same place. A native range input keeps it usable by keyboard. */
export function Compare({ before, after, beforeLabel, afterLabel, labelsSq, alt, altSq, sizes = "100vw" }: { before: StaticImageData; after: StaticImageData; beforeLabel: string; afterLabel: string; labelsSq?: [string, string]; alt: string; altSq?: string; sizes?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const sq = useLang() === "sq" && labelsSq;
  const [b, a] = sq ? labelsSq : [beforeLabel, afterLabel];
  const name = sq && altSq ? altSq : alt;
  return (
    <div>
      <div ref={root} className="shot relative" style={{ aspectRatio: `${after.width} / ${after.height}`, "--x": "50%" } as CSSProperties}>
        <Image src={after} alt={`${name}: ${a}`} sizes={sizes} quality={72} placeholder="blur" />
        <div className="compare-after absolute inset-0"><Image src={before} alt={`${name}: ${b}`} sizes={sizes} quality={72} placeholder="blur" /></div>
        <input
          type="range" min={-4} max={104} step={0.1} defaultValue={50}
          aria-label={sq ? `Krahasoni: ${b.toLowerCase()} dhe ${a.toLowerCase()}` : `Compare ${b.toLowerCase()} with ${a.toLowerCase()}`}
          onInput={(e) => root.current?.style.setProperty("--x", `${e.currentTarget.value}%`)}
          className="range absolute inset-x-0 bottom-[6%] px-[var(--gut)] text-white"
        />
      </div>
      <div className="label mt-3 flex justify-between text-mute"><span suppressHydrationWarning>{b}</span><span suppressHydrationWarning>{a}</span></div>
    </div>
  );
}
