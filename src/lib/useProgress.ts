"use client";
import { useEffect, type RefObject } from "react";
import { reducedMotion } from "./light";

/**
 * Smoothed scroll progress of an element, passed to `onChange` outside React.
 * "through": 0 when its top meets the viewport top, 1 when its bottom meets the viewport bottom (sticky sections).
 * "enter":   0 when its top enters at the bottom of the viewport, 1 when its centre passes 45% of the viewport.
 */
export function useProgress(ref: RefObject<HTMLElement | null>, mode: "through" | "enter", onChange: (p: number) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reducedMotion()) {
      onChange(mode === "enter" ? 1 : 0);
      return;
    }
    let raf = 0;
    let now = -1;
    const target = () => {
      const r = el.getBoundingClientRect();
      const vh = innerHeight;
      const v = mode === "through" ? -r.top / Math.max(1, r.height - vh) : (vh * 0.92 - r.top) / (r.height * 0.6 + vh * 0.45);
      return Math.min(1, Math.max(0, v));
    };
    const tick = () => {
      const t = target();
      if (now < 0) now = t;
      now += (t - now) * 0.14;
      if (Math.abs(t - now) < 0.0004) now = t;
      onChange(now);
      raf = now === t ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { addEventListener("scroll", wake, { passive: true }); addEventListener("resize", wake); wake(); }
      else { removeEventListener("scroll", wake); removeEventListener("resize", wake); }
    }, { rootMargin: "20%" });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); removeEventListener("scroll", wake); removeEventListener("resize", wake); };
  }, [ref, mode, onChange]);
}
