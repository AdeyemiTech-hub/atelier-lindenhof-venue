import { forwardRef, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronLeft, ChevronRight, Minus, Plus, X } from "lucide-react";
import { DEPOSIT, EXTRAS, GUESTS, PACKAGES, eur, isWeekend, quote, statusOf, type DayStatus } from "../data/booking";

const MONTHS = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const DOW = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
const DOW_LONG = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
const STATUS_TEXT: Record<DayStatus, string> = { past: "vorbei", free: "frei", evening: "nur abends frei", booked: "belegt" };

const fmtDate = (d: Date) => `${DOW_LONG[d.getDay()]} ${d.getDate()}. ${MONTHS[d.getMonth()]}`;

const Booking = forwardRef<HTMLElement>(function Booking(_, ref) {
  const today = new Date();
  const [view, setView] = useState({ y: today.getFullYear(), m: today.getMonth() });
  const [date, setDate] = useState<Date | null>(null);
  const [pkgId, setPkgId] = useState("dinner");
  const [guests, setGuests] = useState(42);
  const [extras, setExtras] = useState<string[]>(["flowers"]);
  const [sheet, setSheet] = useState<"closed" | "form" | "sent">("closed");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const pkg = PACKAGES.find((p) => p.id === pkgId)!;
  const q = quote(pkg, guests, extras, date);

  const cells = useMemo(() => {
    const first = new Date(view.y, view.m, 1);
    const lead = (first.getDay() + 6) % 7;
    const days = new Date(view.y, view.m + 1, 0).getDate();
    const out: (Date | null)[] = Array(lead).fill(null);
    for (let d = 1; d <= days; d++) out.push(new Date(view.y, view.m, d));
    return out;
  }, [view]);

  const atStart = view.y === today.getFullYear() && view.m === today.getMonth();
  const move = (k: number) => setView(({ y, m }) => ({ y: y + Math.floor((m + k) / 12), m: (((m + k) % 12) + 12) % 12 }));
  const toggle = (id: string) => setExtras((xs) => (xs.includes(id) ? xs.filter((x) => x !== id) : [...xs, id]));
  const status = date ? statusOf(date, today) : null;

  return (
    <section ref={ref} id="buchen" className="book" aria-labelledby="book-h">
      <div className="book-head">
        <h2 id="book-h">Ihr Termin, Ihr Paket.</h2>
        <p>Freie Abende sehen, Paket zusammenstellen, den Preis sofort kennen. Mit 20 % Anzahlung ist der Termin für Sie reserviert.</p>
      </div>

      <div className="book-grid">
        {/* 1 — date */}
        <div className="panel cal" data-step="date">
          <div className="step-h">
            <span className="step-n">1</span>
            <h3>Datum wählen</h3>
          </div>
          <div className="cal-nav">
            <button onClick={() => move(-1)} disabled={atStart} aria-label="Vorheriger Monat"><ChevronLeft size={18} /></button>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.strong key={`${view.y}-${view.m}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                {MONTHS[view.m]} {view.y}
              </motion.strong>
            </AnimatePresence>
            <button onClick={() => move(1)} aria-label="Nächster Monat" data-film="next-month"><ChevronRight size={18} /></button>
          </div>
          <div className="cal-grid" role="grid">
            {DOW.map((d) => (
              <span key={d} className="dow">{d}</span>
            ))}
            {cells.map((d, i) => {
              if (!d) return <span key={`e${i}`} />;
              const s = statusOf(d, today);
              const sel = date?.toDateString() === d.toDateString();
              return (
                <button
                  key={d.toISOString()}
                  className={`day ${s}${sel ? " sel" : ""}`}
                  disabled={s === "past" || s === "booked"}
                  onClick={() => setDate(d)}
                  aria-pressed={sel}
                  aria-label={`${fmtDate(d)}, ${STATUS_TEXT[s]}`}
                  data-film={s === "free" && d.getDay() === 6 ? "free-sat" : undefined}
                >
                  {d.getDate()}
                  {sel && <motion.span layoutId="daysel" className="day-ring" transition={{ type: "spring", stiffness: 500, damping: 34 }} />}
                </button>
              );
            })}
          </div>
          <ul className="legend">
            <li><i className="free" /> frei</li>
            <li><i className="evening" /> nur abends</li>
            <li><i className="booked" /> belegt</li>
          </ul>
          <p className="cal-note" aria-live="polite">
            {date ? (
              <>
                <b>{fmtDate(date)}</b> ist {STATUS_TEXT[status!]}.{!isWeekend(date) && " Unter der Woche gibt es 10 % Rabatt."}
              </>
            ) : (
              "Samstage sind im Sommer schnell vergeben. Unter der Woche gibt es 10 % Rabatt."
            )}
          </p>
        </div>

        {/* 2 — package */}
        <div className="panel pk" data-step="pkg">
          <div className="step-h">
            <span className="step-n">2</span>
            <h3>Paket und Gäste</h3>
          </div>
          <div className="pk-list" role="radiogroup" aria-label="Paket">
            {PACKAGES.map((p) => (
              <button key={p.id} role="radio" aria-checked={p.id === pkgId} className={`pk-card${p.id === pkgId ? " on" : ""}`} onClick={() => setPkgId(p.id)} data-film={`pkg-${p.id}`}>
                <img src={p.img} alt="" />
                <span className="pk-txt">
                  <b>{p.name}</b>
                  <small>{p.note}</small>
                </span>
                <span className="pk-pp">{p.pp} €<small>p. P.</small></span>
              </button>
            ))}
          </div>

          <div className="guests">
            <label htmlFor="g">Gäste</label>
            <div className="stepper">
              <button onClick={() => setGuests((g) => Math.max(GUESTS.min, g - 1))} aria-label="Weniger Gäste"><Minus size={16} /></button>
              <motion.output key={guests} initial={{ y: -6, opacity: 0.4 }} animate={{ y: 0, opacity: 1 }}>{guests}</motion.output>
              <button onClick={() => setGuests((g) => Math.min(GUESTS.max, g + 1))} aria-label="Mehr Gäste" data-film="guest-plus"><Plus size={16} /></button>
            </div>
            <input id="g" type="range" min={GUESTS.min} max={GUESTS.max} value={guests} onChange={(e) => setGuests(+e.target.value)} style={{ ["--v" as string]: `${((guests - GUESTS.min) / (GUESTS.max - GUESTS.min)) * 100}%` }} />
            <div className="seats" aria-hidden>
              {Array.from({ length: GUESTS.max }, (_, i) => (
                <span key={i} className={i < guests ? "on" : ""} />
              ))}
            </div>
          </div>

          <div className="extras">
            <span className="mini-h">Extras</span>
            {EXTRAS.map((e) => {
              const on = extras.includes(e.id);
              return (
                <button key={e.id} className={`chip${on ? " on" : ""}`} onClick={() => toggle(e.id)} aria-pressed={on} data-film={`x-${e.id}`}>
                  {on ? <Check size={14} /> : <Plus size={14} />}
                  {e.name}
                  <small>{e.perGuest ? `${e.price} € p. P.` : eur(e.price)}</small>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 — slip */}
        <aside className="slip" data-step="slip" aria-live="polite">
          <div className="step-h">
            <span className="step-n">3</span>
            <h3>Ihr Angebot</h3>
          </div>
          <p className="slip-date">{date ? fmtDate(date) + " " + (date.getFullYear()) : "Noch kein Datum gewählt"}</p>
          <ul className="slip-lines">
            <AnimatePresence initial={false}>
              {q.lines.map((l) => (
                <motion.li key={l.label.split(",")[0]} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                  <span>{l.label}</span>
                  <span>{l.amount < 0 ? "− " + eur(-l.amount) : eur(l.amount)}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <div className="slip-total">
            <span>Gesamt, geschätzt</span>
            <Roll value={q.total} />
          </div>
          <div className="slip-dep">
            <span>Anzahlung {DEPOSIT * 100} %</span>
            <Roll value={q.deposit} />
          </div>
          <button className="btn-ink" disabled={!date} onClick={() => setSheet("form")} data-film="reserve">
            {date ? "Termin mit Anzahlung sichern" : "Erst ein Datum wählen"}
          </button>
          <p className="slip-fine">Der Rest wird zwei Wochen vor der Feier fällig. Kostenlos stornierbar bis 90 Tage vorher.</p>
        </aside>
      </div>

      <AnimatePresence>
        {sheet !== "closed" && date && (
          <motion.div className="sheet-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSheet("closed")}>
            <motion.div
              className="sheet"
              role="dialog"
              aria-modal
              aria-labelledby="sheet-h"
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="sheet-x" onClick={() => setSheet("closed")} aria-label="Schließen"><X size={18} /></button>
              {sheet === "form" ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSheet("sent");
                  }}
                >
                  <h3 id="sheet-h">{fmtDate(date)} reservieren</h3>
                  <p className="sheet-sum">{pkg.name}, {guests} Gäste. Anzahlung <b>{eur(q.deposit)}</b> von {eur(q.total)}.</p>
                  <label>Ihr Name<input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" data-film="name" /></label>
                  <label>E-Mail<input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" data-film="email" /></label>
                  <button className="btn-ink" type="submit" data-film="send">Weiter zur Anzahlung</button>
                  <p className="slip-fine">Demo: Es wird nichts gesendet und nichts bezahlt.</p>
                </form>
              ) : (
                <div className="sent">
                  <motion.svg viewBox="0 0 64 64" className="sent-ic" aria-hidden>
                    <motion.circle cx="32" cy="32" r="28" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
                    <motion.path d="M20 33l8 8 16-18" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.5 }} />
                  </motion.svg>
                  <h3 id="sheet-h">{fmtDate(date)} ist für Sie vorgemerkt.</h3>
                  <p>
                    {name ? `Danke, ${name.split(" ")[0]}. ` : ""}Der Link zur Anzahlung über {eur(q.deposit)} geht an {email || "Ihre E-Mail"}. Sobald sie eingeht, ist der Termin fest gebucht.
                  </p>
                  <button className="btn-ink" onClick={() => setSheet("closed")}>Fertig</button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
});
export default Booking;

/** Number that rolls digit by digit when it changes: each digit is a 0–9 strip that slides. */
function Roll({ value }: { value: number }) {
  const s = eur(value);
  return (
    <span className="roll" aria-label={s}>
      {s.split("").map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={s.length - i} className="roll-col" aria-hidden>
            <motion.span className="roll-strip" initial={false} animate={{ y: `${-+ch * 10}%` }} transition={{ type: "spring", stiffness: 260, damping: 28 }}>
              {"0123456789".split("").map((d) => (
                <span key={d}>{d}</span>
              ))}
            </motion.span>
          </span>
        ) : (
          <span key={`c${s.length - i}`} aria-hidden>{ch === " " ? "\u2009" : ch}</span>
        ),
      )}
    </span>
  );
}
