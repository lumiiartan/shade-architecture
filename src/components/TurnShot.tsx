"use client";
import { useState, type ReactNode } from "react";
import { useLang } from "@/lib/lang";
import { useLight } from "@/lib/light";

/** Wraps a day and dusk pair with a control that turns just this one image. */
export function TurnShot({ children, label }: { children: ReactNode; label: string }) {
  const [flip, setFlip] = useState(false);
  const light = useLight();
  const lang = useLang();
  const dusk = (light === "dusk") !== flip;
  const text = lang === "sq" ? (dusk ? "Shiko ditën" : "Shiko në muzg") : (dusk ? "See by day" : "See at dusk");
  return (
    <div className="turn group relative" data-flip={flip}>
      {children}
      <button type="button" onClick={() => setFlip(!flip)} aria-label={`${text}: ${label}`} className="label mt-1 inline-flex min-h-11 cursor-pointer items-center text-mute transition-colors after:absolute after:inset-0 hover:text-ink">
        <span className="link quiet">{text}</span>
      </button>
    </div>
  );
}
