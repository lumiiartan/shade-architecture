"use client";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/lang";
import { useLight } from "@/lib/light";
import type { LightModel } from "@/lib/lightModel";
import { calendar, clock, compass, compassSq, daylight, sunAt } from "@/lib/sun";
import { Wordmark } from "./Solids";

/** The wordmark built as five small buildings, lit by today's real sun path over Prishtinë. */
export function LightStudy() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const model = useRef<LightModel | null>(null);
  const light = useLight();
  const sq = useLang() === "sq";
  const [day, setDay] = useState<{ rise: number; set: number } | null>(null);
  const [time, setTime] = useState(0);
  const [state, setState] = useState<"wait" | "on" | "off">("wait");

  useEffect(() => {
    const now = new Date();
    const d = daylight(now);
    const rise = d.rise.getTime(), set = d.set.getTime();
    setDay({ rise, set });
    // Start from the actual hour if the sun is up, otherwise mid-morning, when the shadows are long.
    const t = now.getTime();
    setTime(t > rise + 3e6 && t < set - 3e6 ? t : rise + (set - rise) * 0.3);
  }, []);

  useEffect(() => {
    const el = canvas.current!;
    let dead = false;
    const ro = new ResizeObserver(() => model.current?.resize());
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      try {
        const { createLightModel } = await import("@/lib/lightModel");
        if (dead) return;
        model.current = createLightModel(el);
        model.current.resize();
        ro.observe(el);
        setState("on");
      } catch { setState("off"); }
    }, { rootMargin: "700px" });
    io.observe(el);
    return () => { dead = true; io.disconnect(); ro.disconnect(); model.current?.destroy(); model.current = null; };
  }, []);

  const s = time ? sunAt(new Date(time)) : null;
  useEffect(() => { if (s && state === "on") model.current?.sun(s.altitude, s.azimuth); }, [s?.altitude, s?.azimuth, state]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (state === "on") model.current?.theme(light === "dusk"); }, [light, state]);

  const deg = s ? Math.max(0, Math.round(s.altitude)) : 0;
  return (
    <div>
      <div
        className="relative aspect-[16/10] w-full sm:aspect-[2/1] lg:aspect-[2.5/1]"
        onPointerMove={(e) => { if (e.pointerType === "mouse") model.current?.turn((e.clientX / innerWidth - 0.5) * 2); }}
      >
        <canvas ref={canvas} aria-hidden className={`absolute inset-0 size-full transition-opacity duration-1000 ${state === "on" ? "" : "opacity-0"}`} />
        {state === "off" && <Wordmark className="absolute inset-x-[4%] top-1/2 -translate-y-1/2" />}
      </div>
      <div className="wrap grid12 items-end gap-y-3">
        <div className="col-span-12 lg:col-span-7">
          <input
            type="range" className="range"
            aria-label={sq ? "Ora e ditës" : "Time of day"}
            aria-valuetext={day ? (sq ? `${clock(new Date(time))}, dielli ${deg} gradë lart` : `${clock(new Date(time))}, sun ${deg} degrees high`) : undefined}
            min={day?.rise ?? 0} max={day?.set ?? 1} step={60000} value={time}
            disabled={!day}
            onChange={(e) => setTime(Number(e.target.value))}
          />
          <div className="small flex justify-between text-mute">
            <span>{day ? `${sq ? "Lindja e diellit" : "Sunrise"} ${clock(new Date(day.rise))}` : "\u00a0"}</span>
            <span>{day ? `${sq ? "Perëndimi i diellit" : "Sunset"} ${clock(new Date(day.set))}` : ""}</span>
          </div>
        </div>
        <p className="small col-span-12 min-h-[3em] tabular-nums lg:col-span-4 lg:col-start-9">
          {s && <>Prishtinë, {calendar(new Date(time), sq ? "sq" : "en")}, {clock(new Date(time))}<br /><span className="text-mute">{sq ? `Dielli ${deg}° lart, nga ${compassSq(s.azimuth)}` : `Sun ${deg}° high, from the ${compass(s.azimuth)}`}</span></>}
        </p>
      </div>
    </div>
  );
}
