"use client";
import type { StaticImageData } from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { useLang } from "@/lib/lang";
import { useLight } from "@/lib/light";
import { createLightGL, loaded, type LightGL } from "@/lib/lightGL";
import { useProgress } from "@/lib/useProgress";
import { Art, TALL } from "./Art";
import { Go } from "./Go";
import { Wordmark } from "./Solids";

type Set = { day: StaticImageData; dusk: StaticImageData; mask: StaticImageData };

const sizes = { wideSizes: "max(100vw, 178vh)", tallSizes: "172vw" };

const smooth = (a: number, b: number, v: number) => {
  const x = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return x * x * (3 - 2 * x);
};

/** The opening: House 06 with the headline standing behind its roof. Scrolling lets the evening in. */
export function Hero({ wide, tall }: { wide: Set; tall: Set }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const gl = useRef<LightGL | null>(null);
  const p = useRef(0);
  const light = useLight();
  const lang = useLang();
  const sq = lang === "sq";

  const paint = useCallback(() => {
    const k = smooth(0.06, 0.8, p.current);
    const t = document.documentElement.dataset.light === "dusk" ? 1 - k : k;
    root.current?.style.setProperty("--t", t.toFixed(4));
    root.current?.style.setProperty("--p", p.current.toFixed(4));
    gl.current?.draw(t);
  }, []);

  const onProgress = useCallback((v: number) => { p.current = v; paint(); }, [paint]);
  useProgress(root, "through", onProgress);
  useEffect(paint, [light, paint]);

  useEffect(() => {
    const el = root.current!;
    let dead = false;
    let ro: ResizeObserver | undefined;
    const show = () => { el.dataset.show = "true"; try { sessionStorage.setItem("shade-seen", "1"); } catch {} };
    const late = setTimeout(show, document.documentElement.classList.contains("seen") ? 900 : 2200);
    const start = performance.now();
    const build = async () => {
      gl.current?.destroy();
      const imgs = [...stage.current!.querySelectorAll<HTMLImageElement>("picture img")];
      const mask = new Image();
      mask.src = (matchMedia(TALL).matches ? tall : wide).mask.src;
      await Promise.all([...imgs, mask].map(loaded));
      if (dead || !canvas.current) return;
      // A fresh canvas each time, because a lost context cannot be reused.
      const next = canvas.current.cloneNode() as HTMLCanvasElement;
      canvas.current.replaceWith(next);
      canvas.current = next;
      gl.current = createLightGL(next, imgs[0], imgs[1], mask);
      if (gl.current) {
        el.dataset.ready = "true";
        paint();
        ro?.disconnect();
        ro = new ResizeObserver(() => gl.current?.resize());
        ro.observe(next);
      }
      const wait = document.documentElement.classList.contains("seen") ? 80 : Math.max(0, 1500 - (performance.now() - start));
      setTimeout(() => { clearTimeout(late); show(); }, wait);
    };
    build();
    const mq = matchMedia(TALL);
    const swap = () => setTimeout(build, 60);
    mq.addEventListener("change", swap);
    return () => { dead = true; clearTimeout(late); mq.removeEventListener("change", swap); ro?.disconnect(); gl.current?.destroy(); gl.current = null; };
  }, [paint, tall, wide]);

  return (
    <section ref={root} className="hero" data-over aria-label="SHADE Architecture">
      <div className="hero-pin">
        <div ref={stage} className="hero-stage">
          <Art wide={wide.day} tall={tall.day} {...sizes} first alt="House 06 in Prizren, a white and stone house stepping up a wooded hillside" />
          <Art wide={wide.dusk} tall={tall.dusk} {...sizes} alt="" className="hero-dusk" />
          <div className="hero-sky" aria-hidden><i /><i /></div>
          <h1 className="hero-title">
            <span aria-hidden className="big only-wide"><b>All shades</b></span>
            <span aria-hidden className="big only-tall"><b>All</b><b style={{ "--d": "120ms" } as React.CSSProperties}>shades</b></span>
            <span className="sr-only">All shades of architecture</span>
          </h1>
          <canvas ref={canvas} aria-hidden />
        </div>
        <div className="hero-shade" aria-hidden />
        <div className="hero-front">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
            <p aria-hidden className="text-[clamp(2.3rem,6.4vw,min(7.6rem,12svh))] leading-[0.95] font-light tracking-[-0.055em]">of architecture</p>
            <p className="small max-w-[34ch] pb-[0.5em] text-white/85">
              House 06, Prizren. <Go href="/projects/house-06" className="link">{sq ? "Shiko projektin" : "See the project"}</Go>
            </p>
          </div>
        </div>
        <div className="intro" aria-hidden>
          <span className="sweep-in block"><Wordmark tone="light" /></span>
        </div>
      </div>
    </section>
  );
}
