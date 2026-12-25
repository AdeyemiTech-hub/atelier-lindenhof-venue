import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { EVENING, TOUR_DURATION, type Chapter } from "../data/evening";

export default function Story({ onBook }: { onBook: () => void }) {
  const track = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const n = EVENING.length;

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onReady = () => setReady(true);
    v.addEventListener("canplaythrough", onReady);
    if (v.readyState >= 4) setReady(true);
    return () => v.removeEventListener("canplaythrough", onReady);
  }, []);

  const seekTo = useCallback((progress: number) => {
    const v = videoRef.current;
    if (!v || !ready) return;
    const t = Math.min(progress * TOUR_DURATION, TOUR_DURATION - 0.01);
    if (Math.abs(v.currentTime - t) > 0.03) {
      v.currentTime = t;
    }
  }, [ready]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(Math.min(n - 1, Math.max(0, Math.floor(p * n * 0.9999))));
    seekTo(p);
  });

  const jump = (i: number) => {
    const el = track.current;
    if (!el) return;
    const top = el.offsetTop + ((el.offsetHeight - window.innerHeight) * (i + 0.5)) / n;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <section ref={track} className="story" style={{ height: `${n * 100}svh` }} aria-label="Ein Abend im Atelier Lindenhof">
      <div className="stage">
        <video
          ref={videoRef}
          className="tour-video"
          src="./tour.mp4"
          muted
          playsInline
          preload="auto"
          aria-hidden
        />
        {!ready && <div className="tour-loading">Laden…</div>}
        <div className="stage-shade" />

        <header className="brand">
          <span className="mark" aria-hidden>
            <svg viewBox="0 0 32 32"><path d="M16 3c5 6 8 10 8 15a8 8 0 0 1-16 0c0-5 3-9 8-15Z" /><path d="M16 12v17" /></svg>
          </span>
          <span>Atelier Lindenhof</span>
          <button className="brand-cta" onClick={onBook}>Termin prüfen</button>
        </header>

        <div className="copy-wrap">
          {EVENING.map((c, i) => (
            <Copy key={c.time} c={c} shown={i === active} first={i === 0} last={i === n - 1} onBook={onBook} />
          ))}
        </div>

        <Clock active={active} p={scrollYProgress} onJump={jump} />
      </div>
    </section>
  );
}

function Copy({ c, shown, first, last, onBook }: { c: Chapter; shown: boolean; first: boolean; last: boolean; onBook: () => void }) {
  const H = first ? "h1" : "h2";
  return (
    <motion.div
      className="copy"
      initial={false}
      animate={shown ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 24, filter: "blur(6px)" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden={!shown}
    >
      <p className="copy-time">
        <span>{c.time}</span> {c.label}
      </p>
      <H className="copy-title">
        <span>{c.title[0]}</span>
        <span>{c.title[1]}</span>
      </H>
      <p className="copy-text">{c.text}</p>
      {first && <p className="scroll-hint">Scrollen, um den Abend zu erleben</p>}
      {last && (
        <button className="btn-candle" onClick={onBook} tabIndex={shown ? 0 : -1}>
          Freie Termine ansehen
        </button>
      )}
    </motion.div>
  );
}

function Clock({ active, p, onJump }: { active: number; p: MotionValue<number>; onJump: (i: number) => void }) {
  const fill = useTransform(p, [0, 1], ["0%", "100%"]);
  return (
    <nav className="clock" aria-label="Ablauf des Abends">
      <div className="clock-rail">
        <motion.div className="clock-fill" style={{ height: fill }} />
        <motion.div className="clock-fill-x" style={{ width: fill }} />
      </div>
      <ol>
        {EVENING.map((c, i) => (
          <li key={c.time} className={i === active ? "on" : i < active ? "past" : ""}>
            <button onClick={() => onJump(i)} aria-current={i === active ? "step" : undefined}>
              <span className="t">{c.time}</span>
              <span className="l">{c.label}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
