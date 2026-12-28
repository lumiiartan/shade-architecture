"use client";
import { useEffect, useMemo, useState } from "react";
import { services, studio } from "@/content/studio";
import { useLang } from "@/lib/lang";

const kinds = [
  { en: "a new house", sq: "një shtëpi të re" },
  { en: "a villa", sq: "një vilë" },
  { en: "an apartment interior", sq: "enterierin e një banese" },
  { en: "a house interior", sq: "enterierin e një shtëpie" },
  { en: "a shop or showroom", sq: "një dyqan ose sallon" },
  { en: "a short-stay rental", sq: "një apartament me qira ditore" },
  { en: "a commercial building", sq: "një objekt komercial" },
  { en: "a public building", sq: "një objekt publik" },
  { en: "visualizations", sq: "vizualizime" },
  { en: "something else", sq: "diçka tjetër" },
];
const sizes = [
  { en: "still to be measured", sq: "ende pa u matur" },
  { en: "up to 100 m²", sq: "deri në 100 m²" },
  { en: "100 to 200 m²", sq: "100 deri 200 m²" },
  { en: "200 to 350 m²", sq: "200 deri 350 m²" },
  { en: "350 to 750 m²", sq: "350 deri 750 m²" },
  { en: "over 750 m²", sq: "mbi 750 m²" },
];
const times = [
  { en: "as soon as possible", sq: "sa më shpejt" },
  { en: "within three months", sq: "brenda tre muajve" },
  { en: "within six months", sq: "brenda gjashtë muajve" },
  { en: "within a year", sq: "brenda një viti" },
  { en: "when the time is right", sq: "kur të vijë koha" },
];
const material = [
  { en: "A plot", sq: "Një parcelë" },
  { en: "Drawings", sq: "Vizatime" },
  { en: "A survey", sq: "Matje gjeodezike" },
  { en: "Photos", sq: "Fotografi" },
  { en: "Reference images", sq: "Imazhe reference" },
  { en: "A 3D model", sq: "Një model 3D" },
];
const serviceSq: Record<string, string> = {
  "architectural-design": "Projektim arkitektonik",
  "interior-design": "Dizajn i enterierit",
  visualization: "Vizualizim",
  supervision: "Mbikëqyrje",
};

/** A project brief written as one sentence. It is composed in the browser and sent by the visitor on WhatsApp. */
export function Brief() {
  const lang = useLang();
  const sq = lang === "sq";
  const [kindIdx, setKindIdx] = useState(0);
  const [place, setPlace] = useState("");
  const [sizeIdx, setSizeIdx] = useState(0);
  const [timeIdx, setTimeIdx] = useState(1);
  const [name, setName] = useState("");
  const [want, setWant] = useState<string[]>([]);
  const [have, setHave] = useState<number[]>([]);
  const [note, setNote] = useState("");
  const [missing, setMissing] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const s = services.find((x) => x.slug === new URLSearchParams(location.search).get("service"));
    if (!s) return;
    setWant([s.slug]);
    if (s.slug === "interior-design") setKindIdx(2);
    if (s.slug === "visualization") setKindIdx(8);
  }, []);

  const toggleStr = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const toggleNum = (list: number[], set: (v: number[]) => void, v: number) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const text = useMemo(() => {
    const kind = kinds[kindIdx][sq ? "sq" : "en"];
    const size = sizes[sizeIdx][sq ? "sq" : "en"];
    const time = times[timeIdx][sq ? "sq" : "en"];
    const wantNames = want.map((slug) => {
      const s = services.find((x) => x.slug === slug);
      return sq ? (serviceSq[slug] ?? s?.name ?? slug) : (s?.name ?? slug);
    });
    const haveNames = have.map((i) => material[i][sq ? "sq" : "en"].toLowerCase().replace("3d", "3D"));
    const rows = sq
      ? [
          `Përshëndetje SHADE, emri im është ${name.trim() || "…"}.`,
          `Po planifikoj ${kind} në ${place.trim() || "…"}.`,
          "",
          `Sipërfaqja: ${size}`,
          `Fillimi: ${time}`,
          wantNames.length ? `Shërbimet: ${wantNames.join(", ")}` : "",
          haveNames.length ? `Tashmë kam: ${haveNames.join(", ")}` : "",
          note.trim() ? `\n${note.trim()}` : "",
        ]
      : [
          `Hello SHADE, my name is ${name.trim() || "…"}.`,
          `I am planning ${kind} in ${place.trim() || "…"}.`,
          "",
          `Size: ${size}`,
          `Start: ${time}`,
          wantNames.length ? `Services: ${wantNames.join(", ")}` : "",
          haveNames.length ? `I already have: ${haveNames.join(", ")}` : "",
          note.trim() ? `\n${note.trim()}` : "",
        ];
    return rows.filter((r, i) => r || i === 2).join("\n");
  }, [sq, name, kindIdx, place, sizeIdx, timeIdx, want, have, note]);

  const check = () => {
    const m = [!place.trim() && "place", !name.trim() && "name"].filter(Boolean) as string[];
    setMissing(m);
    if (m.length) document.getElementById(`brief-${m[0]}`)?.focus();
    return !m.length;
  };
  const err = (k: string) => (missing.includes(k) ? { "aria-invalid": true, "aria-describedby": "brief-error", style: { borderColor: "currentColor", borderBottomWidth: 3 } } : {});

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (check()) window.open(`https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      }}
    >
      <div className="text-[clamp(1.75rem,4.5vw,4.9rem)] leading-[1.34] font-light tracking-[-0.045em]">
        {sq ? "Po planifikoj " : "I am planning "}
        <select className="blank" aria-label={sq ? "Lloji i projektit" : "Type of project"} value={kindIdx} onChange={(e) => setKindIdx(Number(e.target.value))}>
          {kinds.map((k, i) => <option key={k.en} value={i}>{sq ? k.sq : k.en}</option>)}
        </select>{" "}
        {sq ? "në " : "in "}
        <input id="brief-place" className="blank" aria-label={sq ? "Lokacioni i projektit" : "Location of the project"} placeholder={sq ? "qyteti ose adresa" : "town or address"} autoComplete="address-level2" value={place} onChange={(e) => setPlace(e.target.value)} {...err("place")} />
        {sq ? ". Sipërfaqja është " : ". It is "}
        <select className="blank" aria-label={sq ? "Sipërfaqja e përafërt" : "Approximate size"} value={sizeIdx} onChange={(e) => setSizeIdx(Number(e.target.value))}>
          {sizes.map((k, i) => <option key={k.en} value={i}>{sq ? k.sq : k.en}</option>)}
        </select>
        {sq ? ", dhe dua të filloj " : ", and I would like to start "}
        <select className="blank" aria-label={sq ? "Afati kohor" : "Timeline"} value={timeIdx} onChange={(e) => setTimeIdx(Number(e.target.value))}>
          {times.map((k, i) => <option key={k.en} value={i}>{sq ? k.sq : k.en}</option>)}
        </select>
        {sq ? ". Emri im është " : ". My name is "}
        <input id="brief-name" className="blank" aria-label={sq ? "Emri juaj" : "Your name"} placeholder={sq ? "emri juaj" : "your name"} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} {...err("name")} />.
      </div>

      <div className="grid12 mt-[clamp(56px,7vw,120px)] gap-y-12">
        <div className="col-span-12 space-y-10 lg:col-span-6">
          <fieldset>
            <legend className="t3 mb-4">{sq ? "Më duhet ndihmë me" : "I need help with"}</legend>
            <div className="flex flex-wrap gap-2">
              {services.map((s) => (
                <label key={s.slug} className="chip"><input type="checkbox" className="sr-only" checked={want.includes(s.slug)} onChange={() => toggleStr(want, setWant, s.slug)} />{sq ? (serviceSq[s.slug] ?? s.name) : s.name}</label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="t3 mb-4">{sq ? "Tashmë kam" : "I already have"}</legend>
            <div className="flex flex-wrap gap-2">
              {material.map((m, i) => (
                <label key={m.en} className="chip"><input type="checkbox" className="sr-only" checked={have.includes(i)} onChange={() => toggleNum(have, setHave, i)} />{sq ? m.sq : m.en}</label>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="brief-note" className="t3 mb-3 block">{sq ? "Diçka tjetër" : "Anything else"}</label>
            <textarea id="brief-note" rows={4} value={note} onChange={(e) => setNote(e.target.value)} placeholder={sq ? "Si dëshironi të jetoni apo punoni aty, çfarë ka më shumë rëndësi, çfarë të shmangim" : "How you want to live or work there, what matters most, what to avoid"} className="block w-full resize-y border border-line bg-transparent p-4 placeholder:text-mute focus:border-ink" />
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5 lg:col-start-8">
          <div className="lg:sticky lg:top-24">
            <h2 className="t3 mb-4">{sq ? "Përmbledhja juaj" : "Your brief"}</h2>
            <p className="bg-paper-2 p-[clamp(18px,2vw,32px)] whitespace-pre-wrap" aria-live="off">{text}</p>
            <p id="brief-error" role="alert" className="mt-4 min-h-6">
              {missing.length > 0 &&
                (sq
                  ? `Ju lutem shtoni ${missing.map((m) => (m === "place" ? "lokacionin" : "emrin tuaj")).join(" dhe ")} që studioja t'ju përgjigjet saktë.`
                  : `Please add ${missing.map((m) => (m === "place" ? "the location" : "your name")).join(" and ")} so the studio can reply properly.`)}
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <button type="submit" className="btn">{sq ? "Dërgo në WhatsApp" : "Send on WhatsApp"}</button>
              <button type="button" className="btn ghost" onClick={async () => { if (!check()) return; try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2400); } catch {} }}>
                {copied ? (sq ? "U kopjua" : "Copied") : (sq ? "Kopjo përmbledhjen" : "Copy the brief")}
              </button>
            </div>
            <p className="small mt-4 text-mute">
              {sq
                ? "WhatsApp hapet me këtë mesazh gati për dërgim. Vizatimet dhe fotografitë mund t'i shtoni në të njëjtën bisedë. Asgjë nuk ruhet në këtë faqe."
                : "WhatsApp opens with this message ready to send. Add drawings and photos in the same chat. Nothing is stored on this website."}
            </p>
          </div>
        </div>
      </div>
    </form>
  );
}
