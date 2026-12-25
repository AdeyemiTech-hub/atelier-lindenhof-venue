import s3 from "../assets/s3.webp";
import s4 from "../assets/s4.webp";
import s6 from "../assets/s6.webp";

export type Pkg = { id: string; name: string; note: string; pp: number; img: string };
export const PACKAGES: Pkg[] = [
  { id: "fingerfood", name: "Fingerfood-Empfang", note: "Etageren, Bar, 4 Stunden", pp: 39, img: s4 },
  { id: "dinner", name: "Dinner & Feier", note: "3 Gänge, Bar, bis 1 Uhr", pp: 69, img: s3 },
  { id: "wedding", name: "Hochzeit komplett", note: "Dinner, Dessertbuffet, Deko", pp: 95, img: s6 },
];

export type Extra = { id: string; name: string; price: number; perGuest: boolean };
export const EXTRAS: Extra[] = [
  { id: "dessert", name: "Dessertbuffet", price: 10, perGuest: true },
  { id: "bar", name: "Bar-Flatrate", price: 18, perGuest: true },
  { id: "flowers", name: "Blumen & Kerzen", price: 350, perGuest: false },
  { id: "dj", name: "DJ", price: 490, perGuest: false },
];

export const GUESTS = { min: 20, max: 60 };
export const DEPOSIT = 0.2;
export const WEEKDAY_DISCOUNT = 0.1;

export type DayStatus = "past" | "free" | "evening" | "booked";

/**
 * Demo availability: deterministic per date, so the calendar looks the same on every visit.
 * Saturdays fill up first, Fridays next; weekdays are mostly free.
 * In production this comes from the venue's booking backend.
 */
export function statusOf(d: Date, today = new Date()): DayStatus {
  const t = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (d < t) return "past";
  const seed = (d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate()) * 2654435761;
  const r = ((seed >>> 0) % 100) / 100;
  const dow = d.getDay();
  if (dow === 6) return r < 0.62 ? "booked" : r < 0.82 ? "evening" : "free";
  if (dow === 5) return r < 0.35 ? "booked" : r < 0.6 ? "evening" : "free";
  return r < 0.08 ? "booked" : "free";
}

export const isWeekend = (d: Date) => d.getDay() === 5 || d.getDay() === 6;

export function quote(pkg: Pkg, guests: number, extras: string[], date: Date | null) {
  const base = pkg.pp * guests;
  const lines = [{ label: `${pkg.name}, ${guests} Gäste`, amount: base }];
  for (const e of EXTRAS.filter((x) => extras.includes(x.id))) {
    lines.push({ label: e.name, amount: e.perGuest ? e.price * guests : e.price });
  }
  let total = lines.reduce((s, l) => s + l.amount, 0);
  if (date && !isWeekend(date)) {
    const off = Math.round(total * WEEKDAY_DISCOUNT);
    lines.push({ label: "Wochentag-Rabatt (−10%)", amount: -off });
    total -= off;
  }
  return { lines, total, deposit: Math.round(total * DEPOSIT) };
}

export const eur = (n: number) => n.toLocaleString("de-DE", { maximumFractionDigits: 0 }) + " €";
