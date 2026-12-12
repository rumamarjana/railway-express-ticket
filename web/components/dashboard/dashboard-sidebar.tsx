"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { canAccess, type DashboardCapability, type Role } from "@/lib/roles"

const styles = `
.ds-root {
  --ds-paper: #F6F4EE;
  --ds-ink: #14171A;
  --ds-muted: #5C646D;
  --ds-amber: #D95D1E;
  --ds-rule: rgba(20, 23, 26, 0.15);
  --ds-sans: var(--font-sans, "Geist", "Helvetica Neue", Arial, sans-serif);
  --ds-mono: var(--font-mono, "Geist Mono", "SFMono-Regular", Consolas, monospace);
  min-height: calc(100svh - 72px);
  display: grid;
  grid-template-columns: 232px minmax(0, 1fr);
  background: var(--ds-paper);
  color: var(--ds-ink);
  font-family: var(--ds-sans);
  -webkit-font-smoothing: antialiased;
}
.ds-root *, .ds-root *::before, .ds-root *::after { box-sizing: border-box; }
.ds-root :focus-visible { outline: 2px solid var(--ds-amber); outline-offset: 3px; }
.ds-rail { display: flex; flex-direction: column; gap: 10px; padding: 34px 18px 28px; border-right: 1px solid var(--ds-rule); }
.ds-kicker { margin: 0; font-family: var(--ds-mono); font-size: 10px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--ds-amber); }
.ds-rail-title { margin: 4px 0 18px; font-size: 18px; font-weight: 650; letter-spacing: -0.03em; }
.ds-nav { display: grid; gap: 3px; }
.ds-item { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; padding: 9px 10px; border-left: 2px solid transparent; border-radius: 0 3px 3px 0; font-size: 13px; font-weight: 550; color: var(--ds-muted); text-decoration: none; }
.ds-item:hover { color: var(--ds-ink); background: rgba(20, 23, 26, 0.04); }
.ds-item[aria-current="page"] { border-left-color: var(--ds-amber); color: var(--ds-ink); background: #FFFFFF; }
.ds-tag { font-family: var(--ds-mono); font-size: 9px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--ds-muted); }
.ds-foot { margin: auto 0 0; padding-top: 22px; border-top: 1px solid var(--ds-rule); font-size: 12px; line-height: 1.5; color: var(--ds-muted); }
.ds-content { min-width: 0; padding: clamp(32px, 5vw, 64px) clamp(20px, 4vw, 56px); }
@media (max-width: 760px) {
  .ds-root { grid-template-columns: 1fr; }
  .ds-rail { gap: 8px; padding: 22px 20px; border-right: 0; border-bottom: 1px solid var(--ds-rule); }
  .ds-rail-title { margin-bottom: 10px; }
  .ds-nav { display: flex; flex-wrap: wrap; gap: 6px; }
  .ds-item { padding: 8px 10px; border-left: 0; border-bottom: 2px solid transparent; background: #FFFFFF; }
  .ds-item[aria-current="page"] { border-left: 0; border-bottom-color: var(--ds-amber); }
  .ds-foot { display: none; }
  .ds-content { padding: 28px 20px 48px; }
}
`

type NavItem = {
  href: string
  label: string
  tag?: string
  capability: DashboardCapability
}

const items: NavItem[] = [
  { href: "/dashboard", label: "Overview", capability: "overview" },
  { href: "/dashboard/trains", label: "Trains", tag: "Soon", capability: "manageTrains" },
  { href: "/dashboard/bookings", label: "All bookings", tag: "Soon", capability: "viewAllBookings" },
  { href: "/dashboard/users", label: "Users & roles", tag: "Ready", capability: "manageUsersRoles" },
]

export default function DashboardSidebar({
  children,
  role,
}: {
  children: React.ReactNode
  role: Role
}) {
  const pathname = usePathname()
  const visibleItems = items.filter((item) => canAccess(role, item.capability))

  return (
    <main className="ds-root">
      <style>{styles}</style>
      <aside className="ds-rail">
        <p className="ds-kicker">Ticket office</p>
        <p className="ds-rail-title">Workspace</p>
        <nav className="ds-nav" aria-label="Dashboard sections">
          {visibleItems.map((item) => (
            <Link
              key={item.href}
              className="ds-item"
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              <span>{item.label}</span>
              {item.tag ? <span className="ds-tag">{item.tag}</span> : null}
            </Link>
          ))}
        </nav>
        <p className="ds-foot">Staff tools are added one screen at a time.</p>
      </aside>
      <div className="ds-content">{children}</div>
    </main>
  )
}
