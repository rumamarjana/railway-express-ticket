"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, type FormEvent } from "react"

import { authClient } from "@/lib/auth-client"
import { dashboardPathForRole, isRole } from "@/lib/roles"

const styles = `
.si-root {
  --si-paper: #F6F4EE;
  --si-ink: #14171A;
  --si-muted: #5C646D;
  --si-amber: #D95D1E;
  --si-error: #A33B12;
  --si-rule: rgba(20, 23, 26, 0.15);
  --si-sans: var(--font-sans, "Geist", "Helvetica Neue", Arial, sans-serif);
  --si-mono: var(--font-mono, "Geist Mono", "SFMono-Regular", Consolas, monospace);
  min-height: calc(100svh - 72px);
  display: grid;
  place-items: center;
  padding: clamp(40px, 6vw, 88px) clamp(20px, 4vw, 48px);
  background: var(--si-paper);
  color: var(--si-ink);
  font-family: var(--si-sans);
  -webkit-font-smoothing: antialiased;
}
.si-root *, .si-root *::before, .si-root *::after { box-sizing: border-box; }
.si-root :focus-visible { outline: 2px solid var(--si-amber); outline-offset: 3px; }
.si-card { width: 100%; max-width: 460px; padding: clamp(28px, 4vw, 44px); border: 1px solid var(--si-rule); border-top: 3px solid var(--si-amber); border-radius: 4px; background: #FFFFFF; }
.si-kicker { margin: 0 0 12px; font-family: var(--si-mono); font-size: 10px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--si-amber); }
.si-heading { margin: 0; font-size: clamp(26px, 3vw, 34px); font-weight: 650; line-height: 1.1; letter-spacing: -0.035em; }
.si-intro { margin: 12px 0 32px; font-size: 14px; line-height: 1.6; color: var(--si-muted); }
.si-form { display: grid; gap: 24px; }
.si-field { display: grid; gap: 8px; }
.si-label { font-family: var(--si-mono); font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--si-muted); }
.si-input { width: 100%; padding: 8px 0 12px; border: 0; border-bottom: 1px solid var(--si-rule); border-radius: 0; background: transparent; font: inherit; font-size: 16px; letter-spacing: -0.01em; }
.si-input:hover { border-bottom-color: rgba(20, 23, 26, 0.4); }
.si-field:focus-within .si-label { color: var(--si-ink); }
.si-field:focus-within .si-input { border-bottom-color: var(--si-amber); outline: none; }
.si-input[aria-invalid="true"] { border-bottom-color: var(--si-error); }
.si-error { margin: -6px 0 0; font-size: 13px; line-height: 1.5; color: var(--si-error); }
.si-submit { width: 100%; margin-top: 4px; padding: 15px 20px; border: 0; border-radius: 3px; background: var(--si-amber); color: var(--si-ink); font: inherit; font-size: 14px; font-weight: 700; cursor: pointer; }
.si-submit:hover:not(:disabled) { background: var(--si-ink); color: var(--si-paper); }
.si-submit:disabled { cursor: wait; opacity: 0.7; }
.si-footer { margin: 24px 0 0; font-size: 13px; color: var(--si-muted); }
.si-footer a { color: var(--si-ink); text-decoration: underline; text-underline-offset: 3px; }
`

export default function SigninForm() {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setPending(true)

    const form = new FormData(event.currentTarget)
    const result = await authClient.signIn.email({
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
    })

    setPending(false)

    if (result.error) {
      setError(result.error.message ?? "Sign in failed.")
      return
    }

    const role = (result.data?.user as { role?: unknown } | undefined)?.role
    if (!isRole(role)) {
      setError("Your account has no valid role. Contact an administrator.")
      return
    }

    router.push(dashboardPathForRole(role))
    router.refresh()
  }

  return (
    <main className="si-root">
      <style>{styles}</style>
      <div className="si-card">
        <p className="si-kicker">Ticket office</p>
        <h1 className="si-heading">Sign in</h1>
        <p className="si-intro">Welcome back. Sign in to continue to your tickets.</p>

        <form className="si-form" onSubmit={handleSubmit}>
          <div className="si-field">
            <label className="si-label" htmlFor="signin-email">Email address</label>
            <input
              className="si-input"
              id="signin-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "signin-error" : undefined}
            />
          </div>

          <div className="si-field">
            <label className="si-label" htmlFor="signin-password">Password</label>
            <input
              className="si-input"
              id="signin-password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "signin-error" : undefined}
            />
          </div>

          {error ? (
            <p className="si-error" id="signin-error" role="alert" aria-live="polite">
              {error}
            </p>
          ) : null}

          <button className="si-submit" type="submit" disabled={pending}>
            {pending ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <p className="si-footer">
          New here? <Link href="/signup">Create an account</Link>
        </p>
      </div>
    </main>
  )
}
