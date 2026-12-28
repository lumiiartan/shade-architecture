"use client";
import { useCallback, useRef, type CSSProperties } from "react";
import { useProgress } from "@/lib/useProgress";

/** A sentence that comes into the light word by word as it is scrolled past. */
export function Statement({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");
  useProgress(ref, "enter", useCallback((p: number) => ref.current?.style.setProperty("--p", p.toFixed(4)), []));
  return (
    <p ref={ref} className={`words ${className}`} style={{ "--n": words.length + 2, "--p": 1 } as CSSProperties}>
      {words.map((w, i) => (
        <span key={i} style={{ "--i": i } as CSSProperties}>{w} </span>
      ))}
    </p>
  );
}
