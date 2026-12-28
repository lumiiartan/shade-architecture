"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { studio } from "@/content/studio";
import { useLang } from "@/lib/lang";
import { Go } from "./Go";
import { LangSwitch } from "./LangSwitch";
import { LightSwitch } from "./LightSwitch";
import { Solid } from "./Solids";

const links = [
  { href: "/projects", label: "Projects", sq: "Projektet" },
  { href: "/services", label: "Services", sq: "Shërbimet" },
  { href: "/studio", label: "Studio", sq: "Studioja" },
];
const all = [{ href: "/", label: "Home", sq: "Ballina" }, ...links, { href: "/contact", label: "Contact", sq: "Kontakti" }];

export function Lockup({ tone = "auto" }: { tone?: "auto" | "light" }) {
  return (
    <span className="flex items-center gap-3">
      <span className="block w-[24px]"><Solid letter="S" tone={tone} /></span>
      <span className="block text-[0.9375rem] leading-[0.95] font-normal" aria-hidden>
        <span className="block tracking-[0.09em]">SHADE</span>
        <span className="block pl-[1.35em] tracking-[0.12em]">architecture</span>
      </span>
    </span>
  );
}

type State = "over" | "clear" | "solid";

export function Nav({ count }: { count: number }) {
  const path = usePathname();
  const lang = useLang();
  const sq = lang === "sq";
  const menu = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<State>("clear");
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = scrollY;
    const read = () => {
      const y = scrollY;
      const over = document.querySelector<HTMLElement>("[data-over]");
      const onImage = !!over && y < over.offsetHeight - 64;
      setState(onImage ? "over" : y < 8 ? "clear" : "solid");
      if (y < 120 || y < last - 4) setHidden(false);
      else if (y > last + 4) setHidden(true);
      last = y;
    };
    read();
    addEventListener("scroll", read, { passive: true });
    addEventListener("resize", read);
    return () => { removeEventListener("scroll", read); removeEventListener("resize", read); };
  }, [path]);

  useEffect(() => { menu.current?.close(); }, [path]);

  const over = state === "over";
  const here = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  const cta = sq ? "Filloni një projekt" : "Start a project";

  return (
    <>
      <header className="site-head fixed inset-x-0 top-0 z-40" data-state={state} data-hidden={hidden}>
        <div className="bar wrap flex items-center justify-between gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <div className="flex min-w-0 items-center gap-5">
            <Go href="/" aria-label="SHADE Architecture, home" className="-my-2 py-2"><Lockup tone={over ? "light" : "auto"} /></Go>
            <span className="vr hidden xl:block" aria-hidden />
            <span className="label nav-a hidden whitespace-nowrap xl:block">{sq ? "Prishtinë, Kosovë" : `${studio.city}, ${studio.country}`}</span>
          </div>

          <nav aria-label={sq ? "Kryesore" : "Main"} className="hidden items-center gap-[clamp(26px,2.8vw,48px)] lg:flex">
            {links.map((l) => (
              <Go key={l.href} href={l.href} aria-current={here(l.href) ? "page" : undefined} className="nav-a py-3 text-[0.875rem] tracking-[0.01em]">
                <span className={`link ${here(l.href) ? "" : "quiet"}`}>{sq ? l.sq : l.label}</span>
                {l.href === "/projects" && <sup className="num ml-1 text-[0.625rem]">{count}</sup>}
              </Go>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-[clamp(14px,1.6vw,26px)]">
            <div className="hidden lg:block"><LangSwitch /></div>
            <LightSwitch />
            <span className="vr hidden lg:block" aria-hidden />
            <Go href="/contact" aria-current={here("/contact") ? "page" : undefined} className={`btn sm hidden lg:inline-flex ${over ? "on-image" : here("/contact") ? "ghost" : ""}`}>
              {cta}<span className="arrow" aria-hidden>→</span>
            </Go>
            <button type="button" className="-mr-2 inline-flex min-h-11 cursor-pointer items-center gap-3 px-2 text-[0.875rem] lg:hidden" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
              {sq ? "Meny" : "Menu"}
              <span aria-hidden className="flex w-[18px] flex-col gap-[5px]"><i className="block h-px bg-current" /><i className="block h-px bg-current" /></span>
            </button>
          </div>
        </div>
      </header>

      <dialog ref={menu} className="menu flex-col" aria-label={sq ? "Meny" : "Menu"}>
        <div className="wrap flex h-[var(--nav)] shrink-0 items-center justify-between border-b border-line">
          <Lockup />
          <button type="button" className="-mr-2 inline-flex min-h-11 cursor-pointer items-center gap-3 px-2 text-[0.875rem]" onClick={() => menu.current?.close()}>
            {sq ? "Mbyll" : "Close"}
            <span aria-hidden className="relative block size-[18px]"><i className="absolute inset-x-0 top-1/2 block h-px rotate-45 bg-current" /><i className="absolute inset-x-0 top-1/2 block h-px -rotate-45 bg-current" /></span>
          </button>
        </div>
        <nav aria-label={sq ? "Meny" : "Menu"} className="wrap flex flex-1 flex-col justify-center py-8">
          <ul>
            {all.map((l, i) => (
              <li key={l.href} className="menu-item border-b border-line first:border-t" style={{ "--i": i } as CSSProperties}>
                <Go href={l.href} aria-current={here(l.href) ? "page" : undefined} onClick={() => { if (path === l.href) menu.current?.close(); }} className="flex items-baseline gap-5 py-3">
                  <span className="label num w-6 text-mute">{String(i + 1).padStart(2, "0")}</span>
                  <span className={`text-[clamp(2.1rem,9.5vw,3.75rem)] leading-[1.06] font-light tracking-[-0.05em] ${here(l.href) ? "" : "text-mute"}`}>{sq ? l.sq : l.label}</span>
                </Go>
              </li>
            ))}
          </ul>
        </nav>
        <div className="wrap menu-item shrink-0 pb-[max(24px,env(safe-area-inset-bottom))]" style={{ "--i": all.length } as CSSProperties}>
          <Go href="/contact" className="btn w-full">{cta}<span className="arrow" aria-hidden>→</span></Go>
          <div className="small mt-5 flex items-center justify-between gap-6">
            <div className="flex gap-5">
              <a className="py-2" href={`tel:${studio.tel}`}>{studio.phone}</a>
              <a className="py-2" href={`https://wa.me/${studio.whatsapp}`}>WhatsApp</a>
            </div>
            <div className="flex items-center gap-4">
              <LangSwitch />
              <LightSwitch />
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
