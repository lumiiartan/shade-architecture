"use client";
import { useLang } from "@/lib/lang";

/** Renders English or Albanian copy based on the visitor's chosen language. */
export function T({ en, sq }: { en: string; sq: string }) {
  return <>{useLang() === "sq" ? sq : en}</>;
}
