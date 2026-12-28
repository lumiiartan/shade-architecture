"use client";
import { useSyncExternalStore } from "react";

export type Light = "day" | "dusk";
const root = () => document.documentElement;
const read = (): Light => (root().dataset.light === "dusk" ? "dusk" : "day");

export const useLight = () =>
  useSyncExternalStore<Light>(
    (cb) => {
      window.addEventListener("shade:light", cb);
      return () => window.removeEventListener("shade:light", cb);
    },
    read,
    () => "day",
  );

export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Turns the site from day to dusk or back, sweeping the new light around the point that was pressed. */
export function turnLight(at?: { x: number; y: number }) {
  const next: Light = read() === "day" ? "dusk" : "day";
  const apply = () => {
    root().dataset.light = next;
    try { localStorage.setItem("shade-light", next); } catch {}
    window.dispatchEvent(new Event("shade:light"));
  };
  if (!document.startViewTransition || reducedMotion()) return apply();
  root().style.setProperty("--sx", `${at?.x ?? innerWidth / 2}px`);
  root().style.setProperty("--sy", `${at?.y ?? 0}px`);
  root().classList.add("sweeping");
  document.startViewTransition(apply).finished.finally(() => root().classList.remove("sweeping"));
}
