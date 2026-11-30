"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { THEMES } from "@/lib/config";
import Icon from "./Icon";

const ease = [0.2, 0.8, 0.2, 1] as const;

/* icon and accent colour for each theme */
const LOOK: Record<(typeof THEMES)[number], { icon: string; color: string }> = {
  "NCDs and NTDs": { icon: "heartPulse", color: "#e0483f" },
  Pharma: { icon: "pill", color: "#7b5cff" },
  "Mental Health": { icon: "brain", color: "#c0459c" },
  "Communicable Diseases": { icon: "virus", color: "#0e8f8f" },
  Ageing: { icon: "hourglass", color: "#d9770b" },
  "Healthcare Financing": { icon: "coins", color: "#2e8b45" },
  "Health Systems": { icon: "building", color: "#2f6fd6" },
};

const STEP = 360 / THEMES.length;
const RADIUS = 39; // distance of each theme from the centre, as % of the wheel

/* rounded so the server and the browser render identical positions */
const SPOTS = THEMES.map((_, i) => {
  const a = ((i * STEP - 90) * Math.PI) / 180;
  return { left: `${(50 + RADIUS * Math.cos(a)).toFixed(3)}%`, top: `${(50 + RADIUS * Math.sin(a)).toFixed(3)}%` };
});

/** The themes arranged in a circle. A beam sweeps round to the highlighted one. */
export default function ThemeWheel() {
  const reduce = useReducedMotion();
  const inView = { once: true, margin: "-80px" } as const;
  // `turn` keeps counting up or down, so the beam always takes the short way round
  const [turn, setTurn] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = THEMES.length;
  const active = ((turn % n) + n) % n;
  const theme = THEMES[active];

  const select = (i: number) =>
    setTurn((t) => {
      let d = (i - (((t % n) + n) % n) + n) % n;
      if (d > n / 2) d -= n;
      return t + d;
    });

  useEffect(() => {
    if (paused || reduce) return;
    const id = window.setInterval(() => setTurn((t) => t + 1), 2600);
    return () => window.clearInterval(id);
  }, [paused, reduce]);

  return (
    <section id="themes" className="tw" aria-labelledby="tw-title">
      <div className="wrap">
        <motion.div className="tw-head" initial={{ opacity: 0, y: reduce ? 0 : 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={inView} transition={{ duration: 0.7, ease }}>
          <h2 id="tw-title" className="tw-title">
            Explore the <em>Themes</em>
          </h2>
          <p className="tw-sub">Choose one of {n} themes for your idea.</p>
        </motion.div>

        <motion.div
          className="tw-wheel"
          style={{ ["--tc" as string]: LOOK[theme].color }}
          initial={{ opacity: 0, scale: reduce ? 1 : 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={inView}
          transition={{ duration: 0.9, ease }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <motion.span className="tw-beam" aria-hidden initial={false} animate={{ rotate: turn * STEP }} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 60, damping: 14 }} />
          <span className="tw-ring r1" aria-hidden />
          <span className="tw-ring r2" aria-hidden />
          <span className="tw-ring r3" aria-hidden />

          <div className="tw-hub">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={theme} className="tw-hub-in" initial={{ opacity: 0, scale: reduce ? 1 : 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: reduce ? 1 : 0.7 }} transition={{ duration: 0.22 }}>
                <Icon name={LOOK[theme].icon} size={44} />
                <b>{theme}</b>
                <small>
                  Theme {active + 1} of {n}
                </small>
              </motion.div>
            </AnimatePresence>
          </div>

          <ul className="tw-list">
            {THEMES.map((t, i) => (
              <li key={t} style={{ ...SPOTS[i], ["--c" as string]: LOOK[t].color }}>
                <button type="button" className={i === active ? "on" : ""} aria-pressed={i === active} onClick={() => select(i)} onMouseEnter={() => select(i)} onFocus={() => select(i)}>
                  <span className="tw-dot">
                    <Icon name={LOOK[t].icon} size={30} />
                  </span>
                  <span className="tw-name">{t}</span>
                </button>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
