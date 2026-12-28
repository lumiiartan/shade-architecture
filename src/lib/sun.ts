/** Position of the sun over Prishtinë. NOAA approximation, accurate to a fraction of a degree. */
export const PRISHTINE = { lat: 42.6629, lon: 21.1655, tz: "Europe/Belgrade" };
const rad = Math.PI / 180;

export function sunAt(date: Date, { lat, lon } = PRISHTINE) {
  const d = date.getTime() / 86400000 + 2440587.5 - 2451545;
  const g = (357.529 + 0.98560028 * d) * rad;
  const q = 280.459 + 0.98564736 * d;
  const L = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * rad;
  const e = (23.439 - 0.00000036 * d) * rad;
  const dec = Math.asin(Math.sin(e) * Math.sin(L));
  const ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L));
  const gmst = (18.697374558 + 24.06570982441908 * d) % 24;
  const H = (gmst * 15 + lon) * rad - ra;
  const alt = Math.asin(Math.sin(lat * rad) * Math.sin(dec) + Math.cos(lat * rad) * Math.cos(dec) * Math.cos(H));
  const az = Math.atan2(-Math.sin(H), Math.tan(dec) * Math.cos(lat * rad) - Math.sin(lat * rad) * Math.cos(H));
  return { altitude: alt / rad, azimuth: (az / rad + 360) % 360 };
}

/** Sunrise and sunset around the given moment, to the minute. */
export function daylight(date: Date) {
  const noonGuess = new Date(date);
  noonGuess.setUTCHours(10, 30, 0, 0);
  const cross = (from: number, dir: 1 | -1) => {
    for (let m = 0; m < 780; m++) {
      const t = new Date(from + dir * m * 60000);
      if (sunAt(t).altitude < -0.83) return t;
    }
    return new Date(from + dir * 6 * 3600000);
  };
  return { rise: cross(noonGuess.getTime(), -1), set: cross(noonGuess.getTime(), 1) };
}

export const clock = (d: Date) => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: PRISHTINE.tz }).format(d);
export const calendar = (d: Date, lang: "en" | "sq" = "en") => new Intl.DateTimeFormat(lang === "sq" ? "sq" : "en-GB", { day: "numeric", month: "long", timeZone: PRISHTINE.tz }).format(d);
export const compass = (az: number) => ["north", "north-east", "east", "south-east", "south", "south-west", "west", "north-west"][Math.round(az / 45) % 8];
/** The same eight directions in Albanian, in the ablative that follows "nga" ("from the south" = "nga jugu"). */
export const compassSq = (az: number) => ["veriu", "verilindja", "lindja", "juglindja", "jugu", "jugperëndimi", "perëndimi", "veriperëndimi"][Math.round(az / 45) % 8];
