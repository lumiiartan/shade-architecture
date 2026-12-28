"use client";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/lang";
import { clock, sunAt } from "@/lib/sun";

/** The time and height of the sun in Prishtinë at this moment, as one compact line. */
export function SunNow() {
  const lang = useLang();
  const sq = lang === "sq";
  const [info, setInfo] = useState<{ time: string; alt: number } | null>(null);
  useEffect(() => {
    const read = () => {
      const now = new Date();
      setInfo({ time: clock(now), alt: Math.round(sunAt(now).altitude) });
    };
    read();
    const id = setInterval(read, 60000);
    return () => clearInterval(id);
  }, []);
  const a = info?.alt ?? 0;
  const up = a >= 0;
  return (
    <span className="num inline-flex flex-wrap items-center gap-x-3 gap-y-1 [&>span]:whitespace-nowrap">
      {/* A small disc: filled while the sun is up, an outline once it has set. */}
      <span aria-hidden className={`block size-2 rounded-full border border-current transition-colors ${info && up ? "bg-current" : ""}`} />
      <span>{info ? info.time : "--:--"}</span>
      <span aria-hidden className="opacity-50">/</span>
      <span>Prishtinë</span>
      <span aria-hidden className="opacity-50">/</span>
      <span>
        {!info ? (sq ? "Dielli" : "Sun") : sq ? `Dielli ${Math.abs(a)}° ${up ? "mbi" : "nën"} horizont` : `Sun ${Math.abs(a)}° ${up ? "above" : "below"} horizon`}
      </span>
    </span>
  );
}
