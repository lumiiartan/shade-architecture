"use client";
import { setLang, useLang } from "@/lib/lang";

/** Switches the interface between English and Albanian. */
export function LangSwitch({ className = "" }: { className?: string }) {
  const lang = useLang();
  const next = lang === "en" ? "sq" : "en";
  return (
    <button
      type="button"
      onClick={() => setLang(next)}
      aria-label={lang === "en" ? "Kalo në shqip" : "Switch to English"}
      className={`min-h-11 cursor-pointer tracking-[0.04em] ${className}`}
    >
      <span className="link quiet">{lang === "en" ? "SQ" : "EN"}</span>
    </button>
  );
}
