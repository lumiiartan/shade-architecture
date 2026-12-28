"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Adds .in to every [data-reveal] and [data-rise] element once it has entered the screen.
 * This measures boxes instead of using IntersectionObserver, which counts the element's own
 * clip-path and so never fires when a page is entered halfway down an image.
 */
export function Reveals() {
  const path = usePathname();
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const due = [...document.querySelectorAll("[data-reveal]:not(.in), [data-rise]:not(.in)")].filter((n) => {
        const r = n.getBoundingClientRect();
        return r.width > 0 && r.top < innerHeight * 0.92 && r.left < innerWidth * 0.98;
      });
      due.forEach((n) => n.classList.add("in"));
    };
    const ask = () => { raf ||= requestAnimationFrame(check); };
    ask();
    const mo = new MutationObserver(ask);
    mo.observe(document.body, { childList: true, subtree: true });
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    return () => { cancelAnimationFrame(raf); mo.disconnect(); removeEventListener("scroll", ask); removeEventListener("resize", ask); };
  }, [path]);
  return null;
}
