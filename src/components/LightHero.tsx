"use client";
import type { StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { useLang } from "@/lib/lang";
import { useLight } from "@/lib/light";
import { createLightGL, loaded, type LightGL } from "@/lib/lightGL";
import { Art, TALL } from "./Art";

/** Full-screen project opening for a day and dusk pair, with a slider that moves the hour. */
type Pair = { day: StaticImageData; dusk: StaticImageData };
export function LightHero({ wide, tall, alt, altSq, children }: { wide: Pair; tall?: Pair; alt: string; altSq?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const gl = useRef<LightGL | null>(null);
  const raf = useRef(0);
  const t = useRef(0);
  const light = useLight();
  const lang = useLang();

  const paint = useCallback((v: number) => {
    t.current = v;
    root.current?.style.setProperty("--t", v.toFixed(4));
    gl.current?.draw(v);
  }, []);

  useEffect(() => {
    // Ease to the site's light whenever it changes.
    const to = light === "dusk" ? 1 : 0;
    cancelAnimationFrame(raf.current);
    const step = () => {
      const v = t.current + (to - t.current) * 0.07;
      const end = Math.abs(to - v) < 0.002;
      paint(end ? to : v);
      if (range.current) range.current.value = String(end ? to : v);
      if (!end) raf.current = requestAnimationFrame(step);
    };
    step();
    return () => cancelAnimationFrame(raf.current);
  }, [light, paint]);

  useEffect(() => {
    let dead = false;
    const imgs = [...plane.current!.querySelectorAll("img")];
    const ro = new ResizeObserver(() => gl.current?.resize());
    const build = async () => {
      gl.current?.destroy();
      gl.current = null;
      await Promise.all(imgs.map(loaded));
      if (dead || !canvas.current) return;
      const el = canvas.current.cloneNode() as HTMLCanvasElement;
      canvas.current.replaceWith(el);
      canvas.current = el;
      gl.current = createLightGL(el, imgs[0], imgs[1]);
      gl.current?.draw(t.current);
      ro.disconnect();
      ro.observe(el);
    };
    build();
    const mq = matchMedia(TALL);
    const swap = () => setTimeout(build, 60);
    if (tall) mq.addEventListener("change", swap);
    return () => { dead = true; mq.removeEventListener("change", swap); ro.disconnect(); gl.current?.destroy(); gl.current = null; };
  }, [wide, tall]);

  const r = wide.day.width / wide.day.height;
  const rt = tall ? tall.day.width / tall.day.height : r;
  const sizes = { wideSizes: `max(100vw, ${Math.round(r * 100)}vh)`, tallSizes: `max(100vw, ${Math.round(rt * 100)}vh)` };
  return (
    <div ref={root} data-over className="relative h-svh min-h-[560px] overflow-hidden bg-[#0d1216] text-white">
      <div className="shot !absolute inset-0" data-vt style={{ viewTransitionName: "project" }}>
        <div ref={plane} className="plane" style={{ "--r": r, "--rt": rt } as CSSProperties}>
          <Art wide={wide.day} tall={tall?.day} {...sizes} alt={alt} altSq={altSq} first />
          <Art wide={wide.dusk} tall={tall?.dusk} {...sizes} alt="" style={{ opacity: "var(--t, 0)" }} />
          <canvas ref={canvas} aria-hidden />
        </div>
      </div>
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(rgb(8_14_20/0.45),transparent_22%,transparent_48%,rgb(6_10_14/0.8))]" />
      <div className="wrap absolute inset-x-0 bottom-0 grid12 items-end gap-y-4 pb-[clamp(18px,2.4vw,36px)]">
        <div className="col-span-12 lg:col-span-8">{children}</div>
        <div className="col-span-12 sm:col-span-7 lg:col-span-4">
          <input
            ref={range} type="range" min={0} max={1} step={0.002} defaultValue={0} aria-label={lang === "sq" ? "Kalo nga dita në muzg" : "Move from day to dusk"} className="range"
            onInput={(e) => { cancelAnimationFrame(raf.current); paint(Number(e.currentTarget.value)); }}
          />
          <div className="label flex justify-between text-white/80" aria-hidden><span>{lang === "sq" ? "Ditë" : "Day"}</span><span>{lang === "sq" ? "Muzg" : "Dusk"}</span></div>
        </div>
      </div>
    </div>
  );
}
