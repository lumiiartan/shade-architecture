"use client";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/lang";
import { clock, sunAt } from "@/lib/sun";

/** The time and height of the sun in Prishtinë at this moment. */
export function SunNow() {
  const lang = useLang();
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
  if (!info) return <span>{lang === "sq" ? "Prishtinë, Kosovë" : "Prishtinë, Kosovo"}</span>;
  const a = info.alt;
  return (
    <span>
      {lang === "sq"
        ? `${info.time} në Prishtinë. Dielli është ${a >= 0 ? `${a}° mbi` : `${-a}° nën`} horizont.`
        : `${info.time} in Prishtinë. The sun is ${a >= 0 ? `${a}° above` : `${-a}° below`} the horizon.`}
    </span>
  );
}
