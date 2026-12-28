"use client";
import { useEffect, useState } from "react";

export type Lang = "en" | "sq";

const KEY = "shade-lang";
let current: Lang = "en";
const listeners = new Set<() => void>();

const notify = () => listeners.forEach((fn) => fn());

export function setLang(next: Lang) {
  if (next === current) return;
  current = next;
  if (typeof document !== "undefined") document.documentElement.lang = next;
  try { localStorage.setItem(KEY, next); } catch {}
  notify();
}

export function useLang(): Lang {
  const [lang, set] = useState<Lang>("en");
  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === "sq" || saved === "en") {
        current = saved;
        document.documentElement.lang = saved;
      }
    } catch {}
    set(current);
    const on = () => set(current);
    listeners.add(on);
    return () => { listeners.delete(on); };
  }, []);
  return lang;
}
