"use client";
import { useCallback, useRef, type CSSProperties } from "react";
import { useLang } from "@/lib/lang";
import { useProgress } from "@/lib/useProgress";

/** A sentence that comes into the light word by word as it is scrolled past. */
export function Statement({ text, sq, className = "" }: { text: string; sq?: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const lang = useLang();
  const words = (lang === "sq" && sq ? sq : text).split(" ");
  useProgress(ref, "enter", useCallback((p: number) => ref.current?.style.setProperty("--p", p.toFixed(4)), []));
  return (
    <p ref={ref} className={`words ${className}`} style={{ "--n": words.length + 2, "--p": 1 } as CSSProperties}>
      {words.map((w, i) => (
        <span key={i} style={{ "--i": i } as CSSProperties}>{w} </span>
      ))}
    </p>
  );
}
