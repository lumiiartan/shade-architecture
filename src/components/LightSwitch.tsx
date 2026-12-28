"use client";
import { useLang } from "@/lib/lang";
import { turnLight, useLight } from "@/lib/light";

/** Turns the whole site between day and dusk. */
export function LightSwitch({ className = "" }: { className?: string }) {
  const light = useLight();
  const lang = useLang();
  const duskLabel = lang === "sq" ? "Muzg" : "Dusk";
  const dayLabel = lang === "sq" ? "Ditë" : "Day";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={light === "dusk"}
      aria-label={lang === "sq" ? "Drita e mbrëmjes" : "Evening light"}
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        turnLight({ x: r.left + 12, y: r.top + r.height / 2 });
      }}
      className={`group inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2.5 ${className}`}
    >
      <span
        aria-hidden
        className="block size-[20px] shrink-0 rounded-full transition-transform duration-1000 group-hover:rotate-45"
        style={{
          background: "conic-gradient(from 90deg, #fff, #9a9a9a 150deg, #3a3a3a 330deg, #1d1d1d)",
          boxShadow: "0 0 0 1px color-mix(in srgb, currentColor 45%, transparent)",
          rotate: light === "dusk" ? "180deg" : "0deg",
          transitionProperty: "transform, rotate",
        }}
      />
      <span className="label grid text-left max-sm:hidden">
        <span className="invisible col-start-1 row-start-1" aria-hidden>{duskLabel}</span>
        <span className="col-start-1 row-start-1" suppressHydrationWarning>{light === "dusk" ? duskLabel : dayLabel}</span>
      </span>
    </button>
  );
}
