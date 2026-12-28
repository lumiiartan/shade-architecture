"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { studio } from "@/content/studio";
import { useLang } from "@/lib/lang";
import { Go } from "./Go";
import { LangSwitch } from "./LangSwitch";
import { LightSwitch } from "./LightSwitch";
import { Solid } from "./Solids";

const links = [
  { href: "/projects", label: "Projects", sq: "Projektet" },
  { href: "/services", label: "Services", sq: "Shërbimet" },
  { href: "/studio", label: "Studio", sq: "Studio" },
  { href: "/contact", label: "Contact", sq: "Kontakt" },
];

export function Lockup({ tone = "auto" }: { tone?: "auto" | "light" }) {
  return (
    <span className="flex items-center gap-3">
      <span className="block w-[25px]"><Solid letter="S" tone={tone} /></span>
      <span className="block text-[0.95rem] leading-[0.95] font-normal" aria-hidden>
        <span className="block tracking-[0.09em]">SHADE</span>
        <span className="block pl-[1.35em] tracking-[0.12em]">architecture</span>
      </span>
    </span>
  );
}

export function Nav() {
  const path = usePathname();
  const lang = useLang();
  const menu = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<"over" | "shown" | "hidden">("shown");

  useEffect(() => {
    let last = scrollY;
    const read = () => {
      const y = scrollY;
      const over = document.querySelector<HTMLElement>("[data-over]");
      const onImage = !!over && y < over.offsetHeight - 80;
      if (y < 40) setState(onImage ? "over" : "shown");
      else if (y > last + 4) setState("hidden");
      else if (y < last - 4) setState(onImage ? "over" : "shown");
      last = y;
    };
    read();
    addEventListener("scroll", read, { passive: true });
    return () => removeEventListener("scroll", read);
  }, [path]);

  useEffect(() => { menu.current?.close(); }, [path]);

  const over = state === "over";
  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[translate,background-color] duration-700 ease-[var(--out)] focus-within:translate-y-0 ${state === "hidden" ? "-translate-y-full" : ""} ${over ? "text-white" : "bg-paper text-ink"}`}
      >
        <div className="wrap flex h-[76px] items-center justify-between">
          <Go href="/" aria-label="SHADE Architecture, home" className="py-2"><Lockup tone={over ? "light" : "auto"} /></Go>
          <nav aria-label="Main" className="small flex items-center gap-[clamp(20px,2.4vw,40px)]">
            {links.map((l) => (
              <Go key={l.href} href={l.href} aria-current={path.startsWith(l.href) ? "page" : undefined} className="hidden py-3 md:block">
                <span className={`link ${path.startsWith(l.href) ? "" : "quiet"}`}>{lang === "sq" ? l.sq : l.label}</span>
              </Go>
            ))}
            <LangSwitch />
            <LightSwitch />
            <button type="button" className="min-h-11 cursor-pointer md:hidden" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>{lang === "sq" ? "Meny" : "Menu"}</button>
          </nav>
        </div>
      </header>

      <dialog ref={menu} className="menu flex-col justify-between" aria-label={lang === "sq" ? "Meny" : "Menu"}>
        <div className="wrap flex h-[76px] items-center justify-between">
          <Lockup />
          <button type="button" className="small min-h-11 cursor-pointer" onClick={() => menu.current?.close()}>{lang === "sq" ? "Mbyll" : "Close"}</button>
        </div>
        <nav aria-label={lang === "sq" ? "Meny" : "Menu"} className="wrap">
          {[{ href: "/", label: "Home", sq: "Ballina" }, ...links].map((l, i) => (
            <Go key={l.href} href={l.href} onClick={() => { if (path === l.href) menu.current?.close(); }} className="block py-1.5 text-[clamp(2.7rem,14vw,4.6rem)] leading-[1.02] font-light tracking-[-0.055em]" style={{ paddingLeft: i % 2 ? "1.15em" : 0 }}>
              {lang === "sq" ? l.sq : l.label}
            </Go>
          ))}
        </nav>
        <div className="wrap small flex items-end justify-between pb-8">
          <div>
            <a className="block py-1.5" href={`tel:${studio.tel}`}>{studio.phone}</a>
            <a className="block py-1.5" href={`https://wa.me/${studio.whatsapp}`}>WhatsApp</a>
          </div>
          <div className="flex items-center gap-5">
            <LangSwitch />
            <LightSwitch />
          </div>
        </div>
      </dialog>
    </>
  );
}
