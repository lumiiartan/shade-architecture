/**
 * Geometry of the SHADE wordmark, measured from the studio's logo file (1920 x 1080 artboard).
 * Used by the live logo, the image masks in the services section and the 3D light study.
 */
export type Pt = [number, number];
export type Letter = "S" | "H" | "A" | "D" | "E";

export type Piece = {
  /** Outline in artboard pixels */
  outline: Pt[];
  /** Point the shade turns around */
  center: Pt;
  /** CSS conic start angle (clockwise from up) and how far it turns */
  from: number;
  sweep: number;
  /** Grey values (0-255) evenly spaced along the sweep */
  tones: number[];
  /** H is shaded top to bottom in the original instead of around a point */
  linear?: "down" | "up";
};

const arc = (cx: number, cy: number, r: number, a0: number, a1: number, n = 36): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    return [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  });

export const LOGO = { x: 42, y: 337, w: 1790, h: 368 };

export const letters: Record<Letter, { box: { x: number; y: number; w: number; h: number }; pieces: Piece[] }> = {
  S: {
    box: { x: 42, y: 337, w: 313, h: 368 },
    pieces: [
      {
        outline: [...arc(198.5, 493.5, 156.5, -90, 90), [355, 490], [198.5, 490], [198.5, 548], [42, 548]],
        center: [198.5, 490], from: 180, sweep: 270,
        tones: [52, 60, 64, 68, 84, 106, 122, 140, 156, 170, 188, 210, 238],
      },
      {
        outline: [...arc(198.5, 548.5, 156.5, 90, 270), [42, 548], [198.5, 548], [198.5, 490], [355, 490]],
        center: [198.5, 548], from: 0, sweep: 270,
        tones: [52, 60, 64, 68, 84, 106, 122, 140, 156, 170, 188, 210, 238],
      },
    ],
  },
  H: {
    box: { x: 407, y: 357, w: 349, h: 316 },
    pieces: [
      {
        outline: [[407, 357], [563, 357], [563, 516], [599, 516], [599, 673], [407, 673]],
        center: [581, 516], from: 180, sweep: 180, tones: [33, 62, 90, 126, 161, 189, 248], linear: "down",
      },
      {
        outline: [[563, 357], [756, 357], [756, 673], [599, 673], [599, 516], [563, 516]],
        center: [581, 516], from: 0, sweep: 180, tones: [248, 204, 175, 140, 107, 70, 40], linear: "up",
      },
    ],
  },
  A: {
    box: { x: 780, y: 352, w: 349, h: 320 },
    pieces: [
      {
        outline: [[954.5, 352], [1129, 672], [780, 672]],
        center: [954.5, 568], from: 239, sweep: 360,
        tones: [36, 52, 62, 73, 97, 125, 139, 149, 176, 201, 218, 234, 248],
      },
    ],
  },
  D: {
    box: { x: 1149, y: 339, w: 334, h: 334 },
    pieces: [
      {
        outline: [[1149, 339], ...arc(1316, 506, 167, 0, 180), [1149, 673]],
        center: [1316, 506], from: 135, sweep: 360,
        tones: [250, 238, 219, 198, 173, 153, 132, 108, 93, 71, 56, 42, 34],
      },
    ],
  },
  E: {
    box: { x: 1494, y: 337, w: 338, h: 338 },
    pieces: [
      {
        outline: [[1832, 337], [1832, 506], ...arc(1663, 506, 169, 90, 360)],
        center: [1663, 506], from: 90, sweep: 360,
        tones: [242, 220, 206, 196, 178, 155, 141, 128, 106, 91, 71, 48, 36],
      },
    ],
  },
};

export const order: Letter[] = ["S", "H", "A", "D", "E"];

/** Distance from `c` to the furthest crossing of `outline` along angle `deg` (clockwise from up). */
export function reach(outline: Pt[], c: Pt, deg: number): number {
  const a = (deg * Math.PI) / 180;
  const dx = Math.sin(a);
  const dy = -Math.cos(a);
  let best = 0;
  for (let i = 0; i < outline.length; i++) {
    const [x1, y1] = outline[i];
    const [x2, y2] = outline[(i + 1) % outline.length];
    const ex = x2 - x1;
    const ey = y2 - y1;
    const den = dx * ey - dy * ex;
    if (Math.abs(den) < 1e-9) continue;
    const t = ((x1 - c[0]) * ey - (y1 - c[1]) * ex) / den;
    const u = ((x1 - c[0]) * dy - (y1 - c[1]) * dx) / den;
    if (t > best && u >= -1e-6 && u <= 1 + 1e-6) best = t;
  }
  return best;
}

/** Full silhouette of a letter as a CSS polygon with a fixed point count, so any two can morph. */
export function silhouette(letter: Letter, points = 96): string {
  const { x, y, w, h } = letters[letter].box;
  const full: Record<Letter, Pt[]> = {
    S: [...arc(198.5, 493.5, 156.5, -90, 90), ...arc(198.5, 548.5, 156.5, 90, 270)],
    H: [[407, 357], [756, 357], [756, 673], [407, 673]],
    A: letters.A.pieces[0].outline,
    D: letters.D.pieces[0].outline,
    E: letters.E.pieces[0].outline,
  };
  const c: Pt = letter === "A" ? [954.5, 560] : [x + w / 2, y + h / 2];
  // Include exact corner directions so squares and triangles keep sharp corners.
  const out: string[] = [];
  const corners = letter === "H" || letter === "A" || letter === "D" || letter === "E" ? full[letter].filter((_, i, l) => l.length < 6 || isCorner(l, i)) : [];
  const angles = Array.from({ length: points }, (_, i) => (i * 360) / points);
  for (const [px, py] of corners) {
    const a = ((Math.atan2(px - c[0], c[1] - py) * 180) / Math.PI + 360) % 360;
    let k = 0;
    angles.forEach((v, i) => { if (Math.abs(v - a) < Math.abs(angles[k] - a)) k = i; });
    angles[k] = a;
  }
  for (const a of angles) {
    const r = reach(full[letter], c, a);
    const rad = (a * Math.PI) / 180;
    out.push(`${(((c[0] + r * Math.sin(rad) - x) / w) * 100).toFixed(2)}% ${(((c[1] - r * Math.cos(rad) - y) / h) * 100).toFixed(2)}%`);
  }
  return `polygon(${out.join(",")})`;
}

function isCorner(l: Pt[], i: number) {
  const a = l[(i - 1 + l.length) % l.length];
  const b = l[i];
  const c = l[(i + 1) % l.length];
  const v1 = [b[0] - a[0], b[1] - a[1]];
  const v2 = [c[0] - b[0], c[1] - b[1]];
  const n = Math.hypot(v1[0], v1[1]) * Math.hypot(v2[0], v2[1]);
  return n > 1 && (v1[0] * v2[0] + v1[1] * v2[1]) / n < 0.8;
}
