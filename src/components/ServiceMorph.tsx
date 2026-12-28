"use client";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/lang";
import { Go } from "./Go";

type Item = { slug: string; name: string; line: string; image: StaticImageData; alt: string; shape: string; sq: { name: string; line: string; alt: string } };

/** Four services, four solids from the logo. The frame changes shape as you move through the list. */
export function ServiceMorph({ items }: { items: Item[] }) {
  const [on, setOn] = useState(0);
  const sq = useLang() === "sq";
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    // Without a mouse, the row nearest the middle of the screen is the active one.
    if (matchMedia("(hover: hover)").matches) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setOn(Number((e.target as HTMLElement).dataset.i)); }), { rootMargin: "-58% 0px -36% 0px" });
    list.current?.querySelectorAll("li").forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid12 items-start gap-y-8">
      <div className="sticky top-[72px] z-10 col-span-12 bg-paper pb-6 lg:top-[calc(50svh-19vw)] lg:col-span-5 lg:pb-0">
        <div className="morph relative mx-auto aspect-square w-[62vw] max-w-[420px] lg:w-full lg:max-w-[620px]" style={{ clipPath: items[on].shape }}>
          {items.map((s, i) => (
            <div key={s.slug} data-on={i === on} aria-hidden={i !== on}>
              <Image src={s.image} alt={i === on ? (sq ? s.sq.alt : s.alt) : ""} fill sizes="(min-width: 1024px) 40vw, 62vw" quality={72} className="object-cover" />
            </div>
          ))}
        </div>
      </div>
      <ul ref={list} className="col-span-12 lg:col-span-6 lg:col-start-7 lg:py-[6vw]">
        {items.map((s, i) => (
          <li key={s.slug} data-i={i} data-on={i === on} onMouseEnter={() => setOn(i)} className="border-t border-line last:border-b">
            <Go href={`/services/${s.slug}`} onFocus={() => setOn(i)} className="flex items-baseline gap-[clamp(16px,2.2vw,40px)] pt-6 pb-5 lg:pt-7 lg:pb-6">
              <span className={`label num w-6 shrink-0 transition-colors duration-500 ${i === on ? "" : "text-mute"}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className={`t2 block transition-[translate,color] duration-700 ease-[var(--out)] ${i === on ? "translate-x-[0.2em]" : "text-mute"}`}>{sq ? s.sq.name : s.name}</span>
            </Go>
            <div className="fold">
              <div><p className="t3 max-w-[28ch] pb-7 pl-[calc(1.5rem+clamp(16px,2.2vw,40px))]">{sq ? s.sq.line : s.line}</p></div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
