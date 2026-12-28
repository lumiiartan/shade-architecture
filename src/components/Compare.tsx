"use client";
import Image, { type StaticImageData } from "next/image";
import { useRef, type CSSProperties } from "react";

/** Drag between two photographs of the same place. A native range input keeps it usable by keyboard. */
export function Compare({ before, after, beforeLabel, afterLabel, alt, sizes = "100vw" }: { before: StaticImageData; after: StaticImageData; beforeLabel: string; afterLabel: string; alt: string; sizes?: string }) {
  const root = useRef<HTMLDivElement>(null);
  return (
    <div>
      <div ref={root} className="shot relative" style={{ aspectRatio: `${after.width} / ${after.height}`, "--x": "50%" } as CSSProperties}>
        <Image src={after} alt={`${alt}: ${afterLabel}`} sizes={sizes} quality={72} placeholder="blur" />
        <div className="compare-after absolute inset-0"><Image src={before} alt={`${alt}: ${beforeLabel}`} sizes={sizes} quality={72} placeholder="blur" /></div>
        <input
          type="range" min={-4} max={104} step={0.1} defaultValue={50}
          aria-label={`Compare ${beforeLabel.toLowerCase()} with ${afterLabel.toLowerCase()}`}
          onInput={(e) => root.current?.style.setProperty("--x", `${e.currentTarget.value}%`)}
          className="range absolute inset-x-0 bottom-[6%] px-[var(--gut)] text-white"
        />
      </div>
      <div className="small mt-3 flex justify-between text-mute"><span>{beforeLabel}</span><span>{afterLabel}</span></div>
    </div>
  );
}
