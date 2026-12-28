"use client";
import { setLang, useLang } from "@/lib/lang";

/** Switches the interface between English and Albanian. Both codes stay visible; the current one is lit. */
export function LangSwitch({ className = "" }: { className?: string }) {
  const lang = useLang();
  const next = lang === "en" ? "sq" : "en";
  return (
    <button
      type="button"
      onClick={() => setLang(next)}
      aria-label={lang === "en" ? "Kalo në shqip" : "Switch to English"}
      className={`label inline-flex min-h-11 cursor-pointer items-center gap-[0.4em] ${className}`}
    >
      <span className={`transition-opacity duration-300 ${lang === "en" ? "" : "opacity-60"}`}>EN</span>
      <span aria-hidden className="opacity-40">/</span>
      <span className={`transition-opacity duration-300 ${lang === "sq" ? "" : "opacity-60"}`} suppressHydrationWarning>SQ</span>
    </button>
  );
}
