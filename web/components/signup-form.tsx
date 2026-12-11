"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, type FormEvent } from "react"

import { authClient } from "@/lib/auth-client"

const styles = `
.su-root {
  --su-paper: #F6F4EE;
  --su-ink: #14171A;
  --su-muted: #5C646D;
  --su-amber: #D95D1E;
  --su-error: #A33B12;
  --su-rule: rgba(20, 23, 26, 0.15);
  --su-sans: var(--font-sans, "Geist", "Helvetica Neue", Arial, sans-serif);
  --su-mono: var(--font-mono, "Geist Mono", "SFMono-Regular", Consolas, monospace);
  min-height: calc(100svh - 72px);
  display: grid;
  place-items: center;
  padding: clamp(40px, 6vw, 88px) clamp(20px, 4vw, 48px);
  background: var(--su-paper);
  color: var(--su-ink);
  font-family: var(--su-sans);
  -webkit-font-smoothing: antialiased;
}
.su-root *, .su-root *::before, .su-root *::after { box-sizing: border-box; }
.su-root :focus-visible { outline: 2px solid var(--su-amber); outline-offset: 3px; }
.su-card {
  width: 100%;
  max-width: 920px;
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr);
  border: 1px solid var(--su-rule);
  border-radius: 4px;
  background: #FFFFFF;
  overflow: hidden;
}
.su-stub {
  display: flex;
  flex-direction: column;
  gap: 22px;
  padding: 36px 28px;
  border-right: 1px dashed rgba(246, 244, 238, 0.32);
  background: var(--su-ink);
  color: var(--su-paper);
}
.su-brand { display: flex; align-items: center; gap: 11px; }
.su-mark { width: 32px; height: 32px; display: grid; place-items: center; background: var(--su-amber); color: var(--su-ink); border-radius: 4px; }
.su-mark svg { width: 20px; height: 20px; }
.su-brand-name { display: flex; flex-direction: column; line-height: 1; }
.su-brand-name b { font-size: 12px; font-weight: 750; letter-spacing: 0.1em; }
.su-brand-name small { margin-top: 5px; font-family: var(--su-mono); font-size: 9px; letter-spacing: 0.16em; color: rgba(246, 244, 238, 0.62); }
.su-kicker { margin: 14px 0 0; font-family: var(--su-mono); font-size: 10px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--su-amber); }
.su-stub h2 { margin: 0; font-size: 28px; font-weight: 650; line-height: 1.08; letter-spacing: -0.035em; }
.su-stub p { margin: -12px 0 0; font-size: 13px; line-height: 1.6; color: rgba(246, 244, 238, 0.68); }
.su-stub-note { margin-top: auto; padding-top: 20px; border-top: 1px solid rgba(246, 244, 238, 0.16); font-family: var(--su-mono); font-size: 10px; line-height: 1.7; color: rgba(246, 244, 238, 0.55); }
.su-body { min-width: 0; padding: clamp(28px, 4vw, 48px); }
.su-heading { margin: 0; font-size: clamp(24px, 3vw, 32px); font-weight: 650; line-height: 1.1; letter-spacing: -0.035em; }
.su-intro { margin: 12px 0 34px; font-size: 14px; line-height: 1.6; color: var(--su-muted); }
.su-form { display: grid; gap: 24px; }
.su-field { display: grid; gap: 8px; }
.su-label { font-family: var(--su-mono); font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--su-muted); }
.su-input { width: 100%; padding: 8px 0 12px; border: 0; border-bottom: 1px solid var(--su-rule); border-radius: 0; background: transparent; font: inherit; font-size: 16px; letter-spacing: -0.01em; }
.su-input::placeholder { color: rgba(92, 100, 109, 0.6); }
.su-input:hover { border-bottom-color: rgba(20, 23, 26, 0.4); }
.su-field:focus-within .su-label { color: var(--su-ink); }
.su-field:focus-within .su-input { border-bottom-color: var(--su-amber); outline: none; }
.su-input[aria-invalid="true"] { border-bottom-color: var(--su-error); }
.su-error { margin: -6px 0 0; font-size: 13px; line-height: 1.5; color: var(--su-error); }
.su-submit {
  width: 100%;
  margin-top: 4px;
  padding: 15px 20px;
  border: 0;
  border-radius: 3px;
  background: var(--su-amber);
  color: var(--su-ink);
  font: inherit;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}
.su-submit:hover:not(:disabled) { background: var(--su-ink); color: var(--su-paper); }
.su-submit:disabled { cursor: wait; opacity: 0.7; }
.su-back { display: inline-block; margin-top: 22px; font-size: 13px; color: var(--su-muted); text-decoration: underline; text-underline-offset: 3px; }
.su-back:hover { color: var(--su-ink); }

@media (max-width: 720px) {
  .su-card { grid-template-columns: 1fr; }
  .su-stub { gap: 14px; padding: 24px; border-right: 0; border-bottom: 1px dashed rgba(20, 23, 26, 0.28); }
  .su-stub h2 { font-size: 24px; }
  .su-stub p { margin-top: -8px; }
  .su-stub-note { margin-top: 0; border-top: 0; padding-top: 4px; }
}
`

export default function SignupForm() {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setPending(true)

    const form = new FormData(event.currentTarget)
    const result = await authClient.signUp.email({
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
    })

    setPending(false)

    if (result.error) {
      setError(result.error.message ?? "The account could not be created.")
      return
    }

    router.push("/")
  }

  return (
    <main className="su-root">
      <style>{styles}</style>
      <div className="su-card">
        <aside className="su-stub">
          <div className="su-brand">
            <span className="su-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8 3v18M16 3v18M4 9h16M4 15h16" />
              </svg>
            </span>
            <span className="su-brand-name">
              <b>RAILWAY EXPRESS</b>
              <small>TICKET OFFICE</small>
            </span>
          </div>
          <p className="su-kicker">Account application</p>
          <h2>Passenger account</h2>
          <p>Book tickets, keep your trips together, and get your confirmation by email.</p>
          <p className="su-stub-note">
            Standard passenger access is assigned at signup. Staff roles are set by an administrator.
          </p>
        </aside>

        <div className="su-body">
          <h1 className="su-heading">Create your account</h1>
          <p className="su-intro">Use the email address you want on your tickets.</p>

          <form className="su-form" onSubmit={handleSubmit} noValidate={false}>
            <div className="su-field">
              <label className="su-label" htmlFor="name">Full name</label>
              <input
                className="su-input"
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "signup-error" : undefined}
              />
            </div>

            <div className="su-field">
              <label className="su-label" htmlFor="email">Email address</label>
              <input
                className="su-input"
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "signup-error" : undefined}
              />
            </div>

            <div className="su-field">
              <label className="su-label" htmlFor="password">Password</label>
              <input
                className="su-input"
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "signup-error" : undefined}
              />
            </div>

            {error ? (
              <p className="su-error" id="signup-error" role="alert" aria-live="polite">
                {error}
              </p>
            ) : null}

            <button className="su-submit" type="submit" disabled={pending}>
              {pending ? "Creating account…" : "Create account"}
            </button>
          </form>

          <Link className="su-back" href="/">Back to home</Link>
        </div>
      </div>
    </main>
  )
}
