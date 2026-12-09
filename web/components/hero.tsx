"use client"

import Image from "next/image"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useState } from "react"

const COACH_CLASSES = ["Snigdha", "AC Berth", "Shovan Chair"]

const TEETH = 48
const serratedEdge = `polygon(0% 0%, 100% 0%, ${Array.from(
  { length: TEETH },
  (_, i) => {
    const n = TEETH - i
    return `${(((n - 0.5) / TEETH) * 100).toFixed(2)}% 100%, ${(((n - 1) / TEETH) * 100).toFixed(2)}% 0%`
  },
).join(", ")})`

const styles = `
.tl-hero-root {
  --tl-paper: #F6F4EE;
  --tl-ink: #14171A;
  --tl-muted: #5C646D;
  --tl-amber: #D95D1E;
  --tl-green: #1B7A43;
  --tl-rule: rgba(20, 23, 26, 0.15);
  --tl-sans: var(--font-sans, "Geist", "Helvetica Neue", Arial, sans-serif);
  --tl-mono: var(--font-mono, "Geist Mono", "SFMono-Regular", Consolas, monospace);
  position: relative;
  min-height: calc(100svh - 72px);
  overflow: hidden;
  background: var(--tl-ink);
  color: var(--tl-paper);
  font-family: var(--tl-sans);
  -webkit-font-smoothing: antialiased;
}
.tl-hero-root *, .tl-hero-root *::before, .tl-hero-root *::after { box-sizing: border-box; }
.tl-hero-root button, .tl-hero-root input, .tl-hero-root select { font: inherit; color: inherit; }
.tl-hero-root a { color: inherit; }
.tl-hero-root :focus-visible { outline: 2px solid var(--tl-amber); outline-offset: 3px; }
.tl-hero-grid { position: absolute; inset: 0; z-index: 0; pointer-events: none; background-image: linear-gradient(90deg, rgba(246,244,238,0.045) 1px, transparent 1px); background-size: calc((100% - 96px) / 12) 100%; background-position: 48px 0; }
.tl-hero-media { position: absolute; inset: 0 0 0 37%; z-index: 0; }
.tl-hero-media-img { position: absolute; inset: 0; }
.tl-hero-media-img img { object-fit: cover; object-position: 50% 42%; }
.tl-hero-media::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, var(--tl-ink) 0%, rgba(20,23,26,0.94) 22%, rgba(20,23,26,0.5) 58%, rgba(20,23,26,0.16) 100%), linear-gradient(0deg, rgba(20,23,26,0.88) 0%, rgba(20,23,26,0) 48%); }
.tl-hero-credit { position: absolute; right: clamp(20px, 4vw, 48px); bottom: 24px; z-index: 2; max-width: 70%; font-family: var(--tl-mono); font-size: 9px; line-height: 1.5; letter-spacing: 0.02em; text-align: right; color: rgba(246,244,238,0.62); }
.tl-hero-credit a { text-decoration: underline; text-underline-offset: 2px; }
.tl-hero-inner { position: relative; z-index: 1; width: 100%; max-width: 1240px; margin-inline: auto; padding: clamp(64px, 8vw, 108px) clamp(20px, 4vw, 48px) clamp(96px, 11vw, 144px); }
.tl-kicker { display: flex; align-items: center; gap: 11px; margin: 0 0 22px; font-family: var(--tl-mono); font-size: 10px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--tl-amber); }
.tl-kicker::before { content: ""; width: 26px; height: 1px; background: currentColor; }
.tl-title { margin: 0; max-width: 15ch; font-size: clamp(2.75rem, 6vw, 5.25rem); font-weight: 650; line-height: 0.96; letter-spacing: -0.055em; text-wrap: balance; }
.tl-deck { margin: 22px 0 0; max-width: 52ch; font-size: 15px; line-height: 1.6; color: rgba(246,244,238,0.68); }

.tl-search-stack { margin-top: clamp(40px, 5vw, 64px); padding: 14px; border-radius: 6px; background: var(--tl-paper); color: var(--tl-ink); }
.tl-search { overflow: hidden; background: #FFFFFF; border: 1px solid var(--tl-rule); border-radius: 4px; }
.tl-route { display: grid; grid-template-columns: minmax(0, 1fr) 128px minmax(0, 1fr); }
.tl-field { display: flex; flex-direction: column; gap: 9px; min-width: 0; padding: 18px 22px 20px; }
.tl-field--from { border-right: 1px solid var(--tl-rule); }
.tl-field--to { border-left: 1px solid var(--tl-rule); }
.tl-label { font-family: var(--tl-mono); font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--tl-muted); }
.tl-input { width: 100%; min-width: 0; padding: 0; border: 0; border-radius: 0; background: transparent; font-family: var(--tl-mono); font-size: clamp(18px, 2vw, 24px); font-weight: 600; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
.tl-input:focus { outline: none; }
.tl-field:focus-within { outline: 2px solid var(--tl-amber); outline-offset: -2px; }
.tl-switch-cell { position: relative; display: grid; place-items: center; background: #FFFFFF; border-block: 1px solid var(--tl-rule); }
.tl-rail { position: absolute; left: 0; right: 0; top: 50%; height: 2px; background: rgba(20,23,26,0.14); transform: translateY(-50%); }
.tl-rail::before, .tl-rail::after { content: ""; position: absolute; top: -3px; width: 8px; height: 8px; border-radius: 50%; background: var(--tl-ink); }
.tl-rail::before { left: -4px; }
.tl-rail::after { right: -4px; }
.tl-rail-progress { display: block; width: 100%; height: 100%; background: var(--tl-amber); transform-origin: left center; }
.tl-swap { position: relative; z-index: 1; width: 40px; height: 40px; display: grid; place-items: center; padding: 0; background: #FFFFFF; border: 1px solid var(--tl-ink); border-radius: 4px; color: var(--tl-ink); cursor: pointer; }
.tl-swap:hover { background: var(--tl-ink); color: #FFFFFF; }
.tl-swap span { display: grid; place-items: center; }
.tl-swap svg { width: 18px; height: 18px; }
.tl-controls { display: grid; grid-template-columns: 1fr 1fr auto; border-top: 1px solid var(--tl-rule); }
.tl-control { position: relative; display: flex; flex-direction: column; gap: 8px; min-width: 0; padding: 14px 22px 16px; }
.tl-control--date, .tl-control--class { border-right: 1px solid var(--tl-rule); }
.tl-control-value { width: 100%; min-width: 0; padding: 0; border: 0; border-radius: 0; background: transparent; font-family: var(--tl-mono); font-size: 14px; font-variant-numeric: tabular-nums; color-scheme: light; }
select.tl-control-value { appearance: none; padding-right: 20px; cursor: pointer; }
.tl-chevron { position: absolute; right: 22px; bottom: 18px; width: 10px; height: 10px; color: var(--tl-muted); pointer-events: none; }
.tl-submit { display: flex; align-items: center; justify-content: center; padding: 0 clamp(22px, 3vw, 36px); border: 0; border-radius: 0; background: var(--tl-amber); color: var(--tl-ink); font-size: 14px; font-weight: 700; letter-spacing: -0.01em; white-space: nowrap; cursor: pointer; }
.tl-submit:hover { background: var(--tl-ink); color: var(--tl-paper); }

.tl-stub-wrap { position: relative; min-height: 87px; margin-top: 12px; padding-bottom: 9px; }
.tl-stub { display: grid; grid-template-columns: minmax(0, 1.25fr) 1px minmax(0, 1fr) auto; align-items: stretch; min-height: 78px; border: 1px solid var(--tl-rule); border-radius: 4px; background: #FFFFFF; }
.tl-stub-main { display: flex; flex-direction: column; gap: 6px; padding: 13px 20px; }
.tl-stub-label, .tl-meta-label { font-family: var(--tl-mono); font-size: 9px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--tl-muted); }
.tl-stub-pair { display: flex; align-items: baseline; gap: 10px; font-family: var(--tl-mono); font-size: 18px; font-weight: 700; letter-spacing: 0.02em; }
.tl-stub-arrow { color: var(--tl-amber); font-size: 15px; }
.tl-stub-city { font-family: var(--tl-mono); font-size: 10px; color: var(--tl-muted); }
.tl-perf { position: relative; margin-block: 10px; border-left: 1px dashed rgba(20,23,26,0.35); }
.tl-perf::before, .tl-perf::after { content: ""; position: absolute; left: -6px; width: 11px; height: 11px; border: 1px solid var(--tl-rule); border-radius: 50%; background: var(--tl-paper); }
.tl-perf::before { top: -16px; }
.tl-perf::after { bottom: -16px; }
.tl-stub-meta { display: flex; align-items: center; gap: clamp(16px, 2.4vw, 30px); padding: 12px 18px; }
.tl-meta-item { display: flex; flex-direction: column; gap: 5px; }
.tl-meta-value { font-family: var(--tl-mono); font-size: 13px; font-variant-numeric: tabular-nums; }
.tl-stub-ref { display: flex; flex-direction: column; justify-content: center; gap: 5px; padding: 12px 18px; border-left: 1px solid var(--tl-rule); }
.tl-stub-ref .tl-meta-value { color: var(--tl-amber); }
.tl-tear { position: absolute; left: 0; right: 0; bottom: 0; height: 9px; background: #FFFFFF; }

@media (max-width: 900px) {
  .tl-hero-media { inset: 0 0 0 20%; }
  .tl-hero-media::after { background: linear-gradient(90deg, var(--tl-ink) 0%, rgba(20,23,26,0.9) 34%, rgba(20,23,26,0.55) 100%), linear-gradient(0deg, rgba(20,23,26,0.9) 0%, rgba(20,23,26,0) 50%); }
  .tl-title { max-width: 18ch; }
}
@media (max-width: 720px) {
  .tl-hero-media { inset: 0; }
  .tl-hero-media::after { background: linear-gradient(180deg, rgba(20,23,26,0.72) 0%, rgba(20,23,26,0.92) 48%, var(--tl-ink) 100%); }
  .tl-hero-credit { bottom: 14px; }
  .tl-route { grid-template-columns: 1fr; }
  .tl-field--from { border-right: 1px solid var(--tl-rule); border-bottom: 0; }
  .tl-field--to { border-left: 1px solid var(--tl-rule); border-top: 0; }
  .tl-switch-cell { height: 52px; border: 0; border-inline: 1px solid var(--tl-rule); }
  .tl-rail { left: 50%; right: auto; top: 0; bottom: 0; width: 2px; height: auto; transform: translateX(-50%); }
  .tl-rail::before, .tl-rail::after { left: -3px; right: auto; }
  .tl-rail::before { top: -4px; }
  .tl-rail::after { top: auto; bottom: -4px; }
  .tl-controls { grid-template-columns: 1fr; }
  .tl-control--date, .tl-control--class { border-right: 0; border-bottom: 1px solid var(--tl-rule); }
  .tl-submit { min-height: 56px; }
  .tl-stub { grid-template-columns: minmax(0, 1fr) 1px; }
  .tl-stub-meta { grid-column: 1; padding-top: 4px; }
  .tl-perf { grid-column: 2; grid-row: 1 / span 2; }
  .tl-stub-ref { grid-column: 1 / -1; border-left: 0; border-top: 1px solid var(--tl-rule); }
}
@media (max-width: 420px) {
  .tl-search-stack { padding: 9px; }
  .tl-stub { grid-template-columns: 1fr; }
  .tl-perf { display: none; }
  .tl-hero-credit { font-size: 8px; }
}
@media (prefers-reduced-motion: reduce) {
  .tl-links a::after { transition: none; }
}
`

const stationCode = (value: string) => value.split(" - ")[0]?.trim().toUpperCase() || "—"
const stationCity = (value: string) => value.split(" - ").slice(1).join(" - ").trim() || "Select a station"

export default function Hero() {
  const [origin, setOrigin] = useState("DAC - Dhaka")
  const [destination, setDestination] = useState("CTG - Chattogram")
  const [departureDate, setDepartureDate] = useState("2026-12-18")
  const [coachClass, setCoachClass] = useState(COACH_CLASSES[0])
  const [swapTurns, setSwapTurns] = useState(0)
  const reduceMotion = useReducedMotion()

  const swapStations = () => {
    setOrigin(destination)
    setDestination(origin)
    setSwapTurns((turn) => turn + 1)
  }

  const formattedDate = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(`${departureDate}T00:00:00`))
  const reference = `${stationCode(origin)}${stationCode(destination)} / ${departureDate.replaceAll("-", "").slice(2)}`
  const summaryKey = `${origin}|${destination}|${departureDate}|${coachClass}`

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.09,
        delayChildren: reduceMotion ? 0 : 0.08,
      },
    },
  }
  const rise = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.62, ease: "easeOut" as const },
    },
  }
  const stubSwap = {
    initial: { opacity: 0, y: reduceMotion ? 0 : 8 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: reduceMotion ? 0 : -8 },
    transition: { duration: reduceMotion ? 0 : 0.22 },
  }

  return (
    <main className="tl-hero-root">
      <style>{styles}</style>

      <div className="tl-hero-grid" aria-hidden="true" />
      <motion.div
        className="tl-hero-media"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.9, ease: "easeOut" }}
      >
        <motion.div
          className="tl-hero-media-img"
          initial={{ scale: reduceMotion ? 1 : 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 1.5, ease: "easeOut" }}
        >
          <Image
            src="/hero-train.jpg"
            alt="A high-speed train waiting at a covered station platform"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 60vw"
          />
        </motion.div>
        <p className="tl-hero-credit">
          Photo:{" "}
          <a href="https://commons.wikimedia.org/wiki/File:High-speed_train_at_platform_in_Milano_Stazione_Centrale.jpg" target="_blank" rel="noreferrer">
            Daniel Case / Wikimedia Commons
          </a>{" "}
          ·{" "}
          <a href="https://creativecommons.org/licenses/by-sa/3.0" target="_blank" rel="noreferrer">
            CC BY-SA 3.0
          </a>
        </p>
      </motion.div>

      <motion.div className="tl-hero-inner" variants={container} initial="hidden" animate="visible">
        <motion.p className="tl-kicker" variants={rise}>
          Rail travel, on your terms
        </motion.p>
        <motion.h1 className="tl-title" variants={rise}>
          Book your next rail departure.
        </motion.h1>
        <motion.p className="tl-deck" variants={rise}>
          Pick your stations, date, and coach. Your ticket details stay in view as you go.
        </motion.p>

        <motion.div className="tl-search-stack" variants={rise}>
          <form className="tl-search" onSubmit={(event) => event.preventDefault()}>
            <div className="tl-route">
              <label className="tl-field tl-field--from">
                <span className="tl-label">From</span>
                <input
                  className="tl-input"
                  type="text"
                  value={origin}
                  onChange={(event) => setOrigin(event.target.value)}
                  autoComplete="off"
                  spellCheck={false}
                />
              </label>

              <div className="tl-switch-cell">
                <span className="tl-rail" aria-hidden="true">
                  <motion.span
                    className="tl-rail-progress"
                    initial={{ scaleX: reduceMotion ? 1 : 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.55, ease: "easeOut" }}
                  />
                </span>
                <motion.button
                  className="tl-swap"
                  type="button"
                  onClick={swapStations}
                  aria-label="Swap origin and destination"
                  whileHover={{ y: reduceMotion ? 0 : -1 }}
                  whileTap={{ scale: reduceMotion ? 1 : 0.92 }}
                >
                  <motion.span
                    animate={{ rotate: reduceMotion ? 0 : swapTurns * 180 }}
                    transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" aria-hidden="true">
                      <path d="M4 8h15m0 0-4-4m4 4-4 4M20 16H5m0 0 4-4m-4 4 4 4" />
                    </svg>
                  </motion.span>
                </motion.button>
              </div>

              <label className="tl-field tl-field--to">
                <span className="tl-label">To</span>
                <input
                  className="tl-input"
                  type="text"
                  value={destination}
                  onChange={(event) => setDestination(event.target.value)}
                  autoComplete="off"
                  spellCheck={false}
                />
              </label>
            </div>

            <div className="tl-controls">
              <label className="tl-control tl-control--date">
                <span className="tl-label">Departure date</span>
                <input
                  className="tl-control-value"
                  type="date"
                  value={departureDate}
                  onChange={(event) => setDepartureDate(event.target.value)}
                />
              </label>

              <label className="tl-control tl-control--class">
                <span className="tl-label">Coach class</span>
                <select
                  className="tl-control-value"
                  value={coachClass}
                  onChange={(event) => setCoachClass(event.target.value)}
                >
                  {COACH_CLASSES.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
                <svg className="tl-chevron" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="m1 3 4 4 4-4" />
                </svg>
              </label>

              <motion.button
                className="tl-submit"
                type="submit"
                whileHover={{ y: reduceMotion ? 0 : -2 }}
                whileTap={{ scale: reduceMotion ? 1 : 0.98 }}
              >
                Search Trains
              </motion.button>
            </div>
          </form>

          <div className="tl-stub-wrap" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div className="tl-stub" key={summaryKey} {...stubSwap}>
                <div className="tl-stub-main">
                  <span className="tl-stub-label">Active route</span>
                  <span className="tl-stub-pair">
                    <span>{stationCode(origin)}</span>
                    <span className="tl-stub-arrow" aria-hidden="true">→</span>
                    <span>{stationCode(destination)}</span>
                  </span>
                  <span className="tl-stub-city">{stationCity(origin)} to {stationCity(destination)}</span>
                </div>

                <span className="tl-perf" aria-hidden="true" />

                <div className="tl-stub-meta">
                  <span className="tl-meta-item">
                    <span className="tl-meta-label">Departure</span>
                    <span className="tl-meta-value">{formattedDate}</span>
                  </span>
                  <span className="tl-meta-item">
                    <span className="tl-meta-label">Coach</span>
                    <span className="tl-meta-value">{coachClass}</span>
                  </span>
                </div>

                <div className="tl-stub-ref">
                  <span className="tl-meta-label">Reference</span>
                  <span className="tl-meta-value">{reference}</span>
                </div>
              </motion.div>
            </AnimatePresence>
            <span className="tl-tear" style={{ clipPath: serratedEdge }} aria-hidden="true" />
          </div>
        </motion.div>
      </motion.div>
    </main>
  )
}
