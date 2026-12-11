"use client"

import Link from "next/link"

import UserAvatar from "@/components/user-avatar"
import { authClient } from "@/lib/auth-client"

type SessionUser = {
  name?: string | null
  email?: string | null
  image?: string | null
  role?: string
}

const styles = `
.dv-root {
  --dv-paper: #F6F4EE;
  --dv-ink: #14171A;
  --dv-muted: #5C646D;
  --dv-amber: #D95D1E;
  --dv-rule: rgba(20, 23, 26, 0.15);
  --dv-sans: var(--font-sans, "Geist", "Helvetica Neue", Arial, sans-serif);
  --dv-mono: var(--font-mono, "Geist Mono", "SFMono-Regular", Consolas, monospace);
  min-height: calc(100svh - 72px);
  padding: clamp(48px, 7vw, 96px) clamp(20px, 4vw, 48px);
  background: var(--dv-paper);
  color: var(--dv-ink);
  font-family: var(--dv-sans);
  -webkit-font-smoothing: antialiased;
}
.dv-root *, .dv-root *::before, .dv-root *::after { box-sizing: border-box; }
.dv-root :focus-visible { outline: 2px solid var(--dv-amber); outline-offset: 3px; }
.dv-inner { width: 100%; max-width: 900px; margin-inline: auto; }
.dv-kicker { margin: 0 0 12px; font-family: var(--dv-mono); font-size: 10px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--dv-amber); }
.dv-heading { margin: 0; font-size: clamp(30px, 5vw, 48px); font-weight: 650; line-height: 1.05; letter-spacing: -0.045em; }
.dv-intro { margin: 14px 0 34px; font-size: 15px; line-height: 1.6; color: var(--dv-muted); }
.dv-card { display: flex; align-items: center; gap: 20px; padding: 24px; border: 1px solid var(--dv-rule); border-left: 3px solid var(--dv-amber); border-radius: 4px; background: #FFFFFF; }
.dv-identity { min-width: 0; }
.dv-name { margin: 0; font-size: 18px; font-weight: 650; letter-spacing: -0.02em; }
.dv-email { margin: 4px 0 0; font-size: 13px; color: var(--dv-muted); overflow-wrap: anywhere; }
.dv-role { display: inline-block; margin-top: 12px; padding: 5px 9px; border: 1px solid var(--dv-rule); border-radius: 3px; font-family: var(--dv-mono); font-size: 10px; letter-spacing: 0.1em; }
.dv-note { margin: 24px 0 0; font-size: 14px; line-height: 1.6; color: var(--dv-muted); }
.dv-link { display: inline-block; margin-top: 22px; font-size: 13px; color: var(--dv-ink); text-decoration: underline; text-underline-offset: 3px; }
`

export default function DashboardView() {
  const { data: session, isPending } = authClient.useSession()

  if (isPending) {
    return (
      <main className="dv-root">
        <style>{styles}</style>
        <div className="dv-inner">
          <h1 className="dv-heading">Loading your account…</h1>
        </div>
      </main>
    )
  }

  const user = session?.user as SessionUser | undefined

  if (!user) {
    return (
      <main className="dv-root">
        <style>{styles}</style>
        <div className="dv-inner">
          <p className="dv-kicker">Account</p>
          <h1 className="dv-heading">Sign in to continue</h1>
          <p className="dv-intro">Your dashboard opens after you sign in.</p>
          <Link className="dv-link" href="/signin">Go to sign in</Link>
        </div>
      </main>
    )
  }

  const staff = user.role === "ADMIN" || user.role === "OPERATOR"

  return (
    <main className="dv-root">
      <style>{styles}</style>
      <div className="dv-inner">
        <p className="dv-kicker">Account</p>
        <h1 className="dv-heading">Dashboard</h1>
        <p className="dv-intro">
          {staff ? "Staff workspace for this account." : "Your passenger account at a glance."}
        </p>

        <section className="dv-card">
          <UserAvatar image={user.image} name={user.name ?? user.email} size={56} />
          <div className="dv-identity">
            <p className="dv-name">{user.name ?? "Account"}</p>
            <p className="dv-email">{user.email}</p>
            <span className="dv-role">{user.role ?? "PASSENGER"}</span>
          </div>
        </section>

        <p className="dv-note">
          {staff ? "Staff tools will appear here." : "Your booking tools will appear here."}
        </p>
        <Link className="dv-link" href="/">Back to home</Link>
      </div>
    </main>
  )
}
