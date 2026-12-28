import type { CSSProperties } from "react";
import { LOGO, letters, order, type Letter, type Piece } from "@/lib/solids";

type Tone = "ink" | "light" | "auto";

function paint(piece: Piece, box: { x: number; y: number; w: number; h: number }, tone: "ink" | "light") {
  const color = (v: number) =>
    tone === "ink" ? `rgb(${v} ${v} ${v})` : `rgb(255 255 255 / ${(0.05 + ((v - 33) / 215) * 0.92).toFixed(3)})`;
  if (piece.linear) {
    const stops = piece.tones.map(color);
    return `linear-gradient(${piece.linear === "down" ? "180deg" : "180deg"}, ${stops.join(", ")})`;
  }
  const cx = ((piece.center[0] - box.x) / box.w) * 100;
  const cy = ((piece.center[1] - box.y) / box.h) * 100;
  const stops = piece.tones.map((v, i) => `${color(v)} ${((piece.sweep * i) / (piece.tones.length - 1)).toFixed(1)}deg`);
  return `conic-gradient(from ${piece.from}deg at ${cx.toFixed(2)}% ${cy.toFixed(2)}%, ${stops.join(", ")})`;
}

function clip(piece: Piece, box: { x: number; y: number; w: number; h: number }) {
  return `polygon(${piece.outline
    .map(([x, y]) => `${(((x - box.x) / box.w) * 100).toFixed(2)}% ${(((y - box.y) / box.h) * 100).toFixed(2)}%`)
    .join(",")})`;
}

/** One letter of the wordmark. Fills its parent, which sets the size. */
export function Solid({ letter, tone = "auto", className = "", style }: { letter: Letter; tone?: Tone; className?: string; style?: CSSProperties }) {
  const { box, pieces } = letters[letter];
  return (
    <span className={`solid ${className}`} style={{ aspectRatio: `${box.w} / ${box.h}`, ...style }}>
      {pieces.map((p, i) => {
        const cx = ((p.center[0] - box.x) / box.w) * 100;
        const cy = ((p.center[1] - box.y) / box.h) * 100;
        const vars = { clipPath: clip(p, box), "--from": `${p.from}deg`, "--at": `${cx}% ${cy}%` } as CSSProperties;
        return (
          <span key={i} className="solid-piece" style={vars}>
            {tone !== "light" && <i className={tone === "auto" ? "solid-ink" : ""} style={{ background: paint(p, box, "ink") }} />}
            {tone !== "ink" && <i className={tone === "auto" ? "solid-light" : ""} style={{ background: paint(p, box, "light") }} />}
          </span>
        );
      })}
    </span>
  );
}

/** The complete wordmark at its original proportions. */
export function Wordmark({ tone = "auto", className = "", label = "SHADE" }: { tone?: Tone; className?: string; label?: string }) {
  return (
    <span role="img" aria-label={label} className={`wordmark ${className}`} style={{ aspectRatio: `${LOGO.w} / ${LOGO.h}` }}>
      {order.map((l) => {
        const { box } = letters[l];
        return (
          <Solid
            key={l}
            letter={l}
            tone={tone}
            style={{
              position: "absolute",
              left: `${((box.x - LOGO.x) / LOGO.w) * 100}%`,
              top: `${((box.y - LOGO.y) / LOGO.h) * 100}%`,
              width: `${(box.w / LOGO.w) * 100}%`,
            }}
          />
        );
      })}
    </span>
  );
}
