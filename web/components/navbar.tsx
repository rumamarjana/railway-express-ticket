import Link from "next/link"

import NavbarAuth from "@/components/navbar-auth"

const styles = `
.tl-nav-root {
  --tl-paper: #F6F4EE;
  --tl-ink: #14171A;
  --tl-muted: #5C646D;
  --tl-amber: #D95D1E;
  --tl-green: #1B7A43;
  --tl-rule: rgba(20, 23, 26, 0.15);
  --tl-sans: var(--font-sans, "Geist", "Helvetica Neue", Arial, sans-serif);
  --tl-mono: var(--font-mono, "Geist Mono", "SFMono-Regular", Consolas, monospace);
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(246, 244, 238, 0.88);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  color: var(--tl-ink);
  font-family: var(--tl-sans);
  -webkit-font-smoothing: antialiased;
  border-bottom: 1px solid var(--tl-rule);
}
.tl-nav-root *, .tl-nav-root *::before, .tl-nav-root *::after { box-sizing: border-box; }
.tl-nav-root a { color: inherit; text-decoration: none; }
.tl-nav-root :focus-visible { outline: 2px solid var(--tl-amber); outline-offset: 3px; }
.tl-nav-root .tl-wrap { width: 100%; max-width: 1240px; margin-inline: auto; padding-inline: clamp(20px, 4vw, 48px); }
.tl-nav-inner { display: flex; align-items: center; gap: 24px; min-height: 72px; }
.tl-brand { display: flex; align-items: center; gap: 11px; flex: 0 0 auto; }
.tl-mark { width: 34px; height: 34px; display: grid; place-items: center; background: var(--tl-amber); color: var(--tl-ink); border-radius: 4px; }
.tl-mark svg { width: 21px; height: 21px; }
.tl-brand-name { display: flex; flex-direction: column; line-height: 1; }
.tl-brand-name b { font-size: 13px; font-weight: 750; letter-spacing: 0.1em; }
.tl-brand-name small { margin-top: 5px; font-family: var(--tl-mono); font-size: 9px; letter-spacing: 0.16em; color: var(--tl-muted); }
.tl-status { display: inline-flex; align-items: center; gap: 9px; margin-left: 6px; padding: 7px 11px; border: 1px solid rgba(27, 122, 67, 0.22); border-radius: 4px; background: rgba(27, 122, 67, 0.05); font-family: var(--tl-mono); font-size: 9px; letter-spacing: 0.11em; color: var(--tl-green); white-space: nowrap; }
.tl-status-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--tl-green); box-shadow: 0 0 0 3px rgba(27, 122, 67, 0.14); animation: tl-pulse 2.6s ease-in-out infinite; }
@keyframes tl-pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.45; transform: scale(0.82); } }
.tl-links { margin-left: auto; display: flex; align-items: center; gap: clamp(18px, 2.6vw, 34px); }
.tl-links a { position: relative; padding-block: 6px; font-size: 13px; font-weight: 550; }
.tl-links a::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: var(--tl-amber); transform: scaleX(0); transform-origin: left; transition: transform 220ms ease; }
.tl-links a:hover { color: var(--tl-amber); }
.tl-links a:hover::after { transform: scaleX(1); }

@media (max-width: 760px) {
  .tl-nav-inner { flex-wrap: wrap; gap: 14px; padding-block: 13px; }
  .tl-status { margin-left: auto; }
  .tl-links { width: 100%; margin-left: 0; justify-content: space-between; padding-top: 9px; border-top: 1px solid var(--tl-rule); }
}
@media (max-width: 420px) {
  .tl-status { font-size: 8px; letter-spacing: 0.05em; padding-inline: 8px; }
}
@media (prefers-reduced-motion: reduce) {
  .tl-status-dot, .tl-links a::after { animation: none; transition: none; }
}
`

export default function Navbar() {
  return (
    <header className="tl-nav-root">
      <style>{styles}</style>
      <div className="tl-wrap tl-nav-inner">
        <Link className="tl-brand" href="/" aria-label="Railway Express home">
          <span className="tl-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M8 3v18M16 3v18M4 9h16M4 15h16" />
            </svg>
          </span>
          <span className="tl-brand-name">
            <b>RAILWAY EXPRESS</b>
            <small>TICKET OFFICE</small>
          </span>
        </Link>

        <div className="tl-status" role="status">
          <span className="tl-status-dot" aria-hidden="true" />
          <span>SYSTEM OPERATIONAL</span>
        </div>

        <nav className="tl-links" aria-label="Primary navigation">
          <a href="#timetable">Timetable</a>
          <a href="#my-tickets">My Tickets</a>
          <NavbarAuth />
        </nav>
      </div>
    </header>
  )
}
