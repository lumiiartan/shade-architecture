"use client";
import { useSyncExternalStore } from "react";

export type Lang = "en" | "sq";

const KEY = "shade-lang";
let current: Lang = "en";
let loaded = false;
const listeners = new Set<() => void>();

/** Reads the saved choice once, the first time any component asks. */
function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "sq" || saved === "en") current = saved;
  } catch {}
  document.documentElement.lang = current;
}

export function setLang(next: Lang) {
  load();
  if (next === current) return;
  current = next;
  document.documentElement.lang = next;
  try { localStorage.setItem(KEY, next); } catch {}
  listeners.forEach((fn) => fn());
}

/**
 * The visitor's language. Static HTML is rendered in English; after hydration every component reads
 * the same shared value, so pages reached by navigation open directly in the chosen language.
 */
export function useLang(): Lang {
  return useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => { listeners.delete(cb); }; },
    () => { load(); return current; },
    () => "en",
  );
}
