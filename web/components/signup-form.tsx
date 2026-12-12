"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, type FormEvent } from "react"

import { authClient } from "@/lib/auth-client"
import { dashboardPathForRole } from "@/lib/roles"

const styles = `
.su-root {
  --su-paper: #F6F4EE;
  --su-ink: #14171A;
  --su-muted: #5C646D;
  --su-amber: #D95D1E;
  --su-green: #1B7A43;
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
.su-role-field { display: grid; gap: 10px; margin: 0; padding: 0; border: 0; }
.su-role-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.su-role-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 116px;
  padding: 16px 8px;
  border: 1px solid var(--su-rule);
  border-radius: 3px;
  background: #FFFFFF;
  color: var(--su-muted);
  cursor: pointer;
  font: inherit;
}
.su-role-card:hover { border-color: rgba(27, 122, 67, 0.5); color: var(--su-ink); }
.su-role-icon { display: grid; place-items: center; width: 30px; height: 30px; }
.su-role-icon svg { width: 26px; height: 26px; }
.su-role-label { font-family: var(--su-mono); font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; }
.su-role-card[aria-pressed="true"] { border: 2px solid var(--su-green); background: rgba(27, 122, 67, 0.04); color: var(--su-green); }
.su-role-card[aria-pressed="true"] .su-role-icon { width: 28px; height: 28px; }
.su-role-check { position: absolute; right: -1px; bottom: -1px; display: grid; place-items: center; width: 22px; height: 22px; border-radius: 12px 0 0 0; background: var(--su-green); color: #FFFFFF; }
.su-role-check svg { width: 12px; height: 12px; }
.su-role-note { margin: 0; font-family: var(--su-mono); font-size: 10px; line-height: 1.6; color: var(--su-muted); }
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
  .su-role-card { min-height: 96px; gap: 8px; }
}
`

/**
 * ADR-0011 (development phase): the selected role is submitted at signup and
 * stored on the user record by Better Auth. Values stay uppercase and are
 * validated server-side against USER_ROLES.
 */
const ROLE_OPTIONS = [
  {
    role: "ADMIN",
    label: "ADMIN",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M12 3l7 3v5.5c0 4.2-2.8 7.8-7 9-4.2-1.2-7-4.8-7-9V6l7-3z" />
        <path d="M9.2 12.2l1.9 1.9 3.8-3.8" />
      </svg>
    ),
  },
  {
    role: "OPERATOR",
    label: "OPERATOR",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12h18" />
      </svg>
    ),
  },
  {
    role: "PASSENGER",
    label: "PASSENGER",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 20a5.5 5.5 0 0 1 11 0M16 5.4a3 3 0 0 1 0 5.3M17.5 14.6a5.5 5.5 0 0 1 3 4.9" />
      </svg>
    ),
  },
] as const

type SignupRole = (typeof ROLE_OPTIONS)[number]["role"]

export default function SignupForm() {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)
  const [selectedRole, setSelectedRole] = useState<SignupRole>("PASSENGER")

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setPending(true)

    const form = new FormData(event.currentTarget)
    const result = await authClient.signUp.email({
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
      role: selectedRole,
    })

    setPending(false)

    if (result.error) {
      setError(result.error.message ?? "The account could not be created.")
      return
    }

    router.push(dashboardPathForRole(selectedRole))
    router.refresh()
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
          <h2>Choose your workspace</h2>
          <p>Pick a role to open its dashboard, then book tickets or manage the ticket office.</p>
          <p className="su-stub-note">
            Development phase (ADR-0011): role selection at signup is for testing only and reverts before production.
          </p>
        </aside>

        <div className="su-body">
          <h1 className="su-heading">Create your account</h1>
          <p className="su-intro">Use the email address you want on your tickets.</p>

          <form className="su-form" onSubmit={handleSubmit} noValidate={false}>
            <fieldset className="su-role-field">
              <legend className="su-label">Please select your role</legend>
              <div className="su-role-grid">
                {ROLE_OPTIONS.map((option) => (
                  <button
                    key={option.role}
                    className="su-role-card"
                    type="button"
                    aria-pressed={selectedRole === option.role}
                    onClick={() => setSelectedRole(option.role)}
                  >
                    <span className="su-role-icon">{option.icon}</span>
                    <span className="su-role-label">{option.label}</span>
                    {selectedRole === option.role ? (
                      <span className="su-role-check" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                    ) : null}
                  </button>
                ))}
              </div>
              <p className="su-role-note">
                Your selection sets your role and opens the matching dashboard.
              </p>
            </fieldset>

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
