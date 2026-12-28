"use client";
import type { StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, type CSSProperties } from "react";
import { useLang } from "@/lib/lang";
import { useLight } from "@/lib/light";
import { createLightGL, loaded, type LightGL } from "@/lib/lightGL";
import { useProgress } from "@/lib/useProgress";
import { Art, TALL } from "./Art";
import { Go } from "./Go";
import { Wordmark } from "./Solids";

type Pair = { day: StaticImageData; dusk: StaticImageData };
type Feature = { href: string; name: string; place: string; area?: string; year: number; sq: { name: string; place: string } };

const smooth = (a: number, b: number, v: number) => {
  const x = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return x * x * (3 - 2 * x);
};

/**
 * The opening: House 06 left whole, with the headline set in its open sky and a title block along
 * the foot of the frame. Scrolling half a screen lets the evening in; the track in the title block shows how far.
 */
export function Hero({ wide, tall, feature }: { wide: Pair; tall: Pair; feature: Feature }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const gl = useRef<LightGL | null>(null);
  const p = useRef(0);
  const light = useLight();
  const lang = useLang();
  const sq = lang === "sq";

  const paint = useCallback(() => {
    const k = smooth(0.04, 0.86, p.current);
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
    const seen = document.documentElement.classList.contains("seen");
    const show = () => { el.dataset.show = "true"; try { sessionStorage.setItem("shade-seen", "1"); } catch {} };
    const late = setTimeout(show, seen ? 700 : 2200);
    const start = performance.now();
    const build = async () => {
      gl.current?.destroy();
      const imgs = [...stage.current!.querySelectorAll<HTMLImageElement>("picture img")];
      await Promise.all(imgs.map(loaded));
      if (dead || !canvas.current) return;
      // A fresh canvas each time, because a lost context cannot be reused.
      const next = canvas.current.cloneNode() as HTMLCanvasElement;
      canvas.current.replaceWith(next);
      canvas.current = next;
      gl.current = createLightGL(next, imgs[0], imgs[1]);
      if (gl.current) {
        paint();
        ro?.disconnect();
        ro = new ResizeObserver(() => gl.current?.resize());
        ro.observe(next);
      }
      const wait = seen ? 60 : Math.max(0, 1500 - (performance.now() - start));
      setTimeout(() => { clearTimeout(late); show(); }, wait);
    };
    build();
    const mq = matchMedia(TALL);
    const swap = () => setTimeout(build, 60);
    mq.addEventListener("change", swap);
    return () => { dead = true; clearTimeout(late); mq.removeEventListener("change", swap); ro?.disconnect(); gl.current?.destroy(); gl.current = null; };
  }, [paint, tall, wide]);

  const r = wide.day.width / wide.day.height;
  const rt = tall.day.width / tall.day.height;
  const sizes = { wideSizes: `max(100vw, ${Math.round(r * 100)}vh)`, tallSizes: `max(100vw, ${Math.round(rt * 100)}vh)` };
  const dusk = light === "dusk";

  return (
    <section ref={root} className="hero" data-over aria-labelledby="hero-title">
      <div className="hero-pin">
        <div ref={stage} className="plane" style={{ "--r": r, "--rt": rt } as CSSProperties}>
          <Art wide={wide.day} tall={tall.day} {...sizes} first alt={sq ? "Shtëpia 06 në Prizren, një shtëpi e bardhë me gur që ngjitet shkallë-shkallë në një kodër me pyll" : "House 06 in Prizren, a white and stone house stepping up a wooded hillside"} />
          <Art wide={wide.dusk} tall={tall.dusk} {...sizes} alt="" className="hero-dusk" />
          <canvas ref={canvas} aria-hidden />
        </div>
        <div className="hero-scrim" aria-hidden />

        <div className="hero-content wrap">
          <h1 id="hero-title" className="hero-title">
            <span><span>{sq ? "Të gjitha hijet" : "All shades"}</span></span>
            <span><span style={{ "--d": "110ms" } as CSSProperties}>{sq ? "e arkitekturës" : "of architecture"}</span></span>
          </h1>

          <div className="hero-bar flex items-end justify-between gap-x-6 gap-y-4 md:grid md:grid-cols-12 md:gap-x-[var(--gap)]">
            <p className="label hidden text-white/72 lg:col-span-3 lg:block">{sq ? "Projekti në fokus" : "Featured project"}</p>
            <p className="min-w-0 md:col-span-6 lg:col-span-3">
              <span className="block text-[0.9375rem]">{sq ? feature.sq.name : feature.name}</span>
              <span className="label num block text-white/72">{[sq ? feature.sq.place : feature.place, feature.area, feature.year].filter(Boolean).join(" · ")}</span>
            </p>
            <div className="hero-cue hidden md:col-span-3 md:block" aria-hidden>
              <span className="label flex justify-between text-white/72"><span>{sq ? "Ditë" : "Day"}</span><span>{sq ? "Muzg" : "Dusk"}</span></span>
              <span className="hero-track mt-2.5 block"><i /></span>
              <span className="label mt-2.5 block text-white/72" suppressHydrationWarning>
                {sq ? (dusk ? "Lëvizni poshtë për dritën e ditës" : "Lëvizni poshtë për muzgun") : dusk ? "Scroll for daylight" : "Scroll for dusk"}
              </span>
            </div>
            <p className="shrink-0 text-right md:col-span-3">
              <Go href={feature.href} className="-mb-2.5 inline-flex min-h-11 items-center gap-2 text-[0.9375rem] whitespace-nowrap">
                <span className="link quiet">{sq ? "Shikoni projektin" : "See the project"}</span><span className="arrow" aria-hidden>→</span>
              </Go>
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
