"use client"

import { useCallback, useEffect, useState } from "react"

import { authClient } from "@/lib/auth-client"
import { apiRequest } from "@/lib/api"

type Role = "PASSENGER" | "OPERATOR" | "ADMIN"
type AdminUser = { id: string; name: string; email: string; role: Role }

const ROLES: Role[] = ["PASSENGER", "OPERATOR", "ADMIN"]

const styles = `
.ur-root {
  --ur-paper: #F6F4EE;
  --ur-ink: #14171A;
  --ur-muted: #5C646D;
  --ur-amber: #D95D1E;
  --ur-rule: rgba(20, 23, 26, 0.15);
  --ur-error: #A33B12;
  --ur-sans: var(--font-sans, "Geist", "Helvetica Neue", Arial, sans-serif);
  --ur-mono: var(--font-mono, "Geist Mono", "SFMono-Regular", Consolas, monospace);
  width: 100%; max-width: 940px;
  color: var(--ur-ink);
  font-family: var(--ur-sans);
}
.ur-root *, .ur-root *::before, .ur-root *::after { box-sizing: border-box; }
.ur-root :focus-visible { outline: 2px solid var(--ur-amber); outline-offset: 3px; }
.ur-kicker { margin: 0 0 12px; font-family: var(--ur-mono); font-size: 10px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--ur-amber); }
.ur-heading { margin: 0; font-size: clamp(28px, 4vw, 40px); font-weight: 650; line-height: 1.05; letter-spacing: -0.04em; }
.ur-intro { margin: 14px 0 34px; font-size: 15px; line-height: 1.6; color: var(--ur-muted); }
.ur-panel { border: 1px solid var(--ur-rule); border-top: 3px solid var(--ur-amber); border-radius: 4px; background: #FFFFFF; }
.ur-head, .ur-row { display: grid; grid-template-columns: minmax(0, 1fr) 108px 148px 76px; gap: 16px; align-items: center; padding: 16px 22px; }
.ur-head { border-bottom: 1px solid var(--ur-rule); font-family: var(--ur-mono); font-size: 9px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--ur-muted); }
.ur-row + .ur-row { border-top: 1px solid var(--ur-rule); }
.ur-name { margin: 0; font-size: 14px; font-weight: 650; letter-spacing: -0.01em; }
.ur-you { margin-left: 8px; padding: 2px 5px; border: 1px solid var(--ur-rule); border-radius: 3px; font-family: var(--ur-mono); font-size: 9px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ur-muted); font-weight: 400; }
.ur-email { margin: 4px 0 0; font-size: 12px; color: var(--ur-muted); overflow-wrap: anywhere; }
.ur-badge { justify-self: start; padding: 5px 9px; border: 1px solid var(--ur-rule); border-radius: 3px; font-family: var(--ur-mono); font-size: 10px; letter-spacing: 0.08em; }
.ur-select { width: 100%; padding: 9px 10px; border: 1px solid var(--ur-rule); border-radius: 3px; background: var(--ur-paper); color: var(--ur-ink); font: inherit; font-size: 13px; cursor: pointer; }
.ur-select:disabled { cursor: wait; opacity: 0.6; }
.ur-save { padding: 10px 12px; border: 0; border-radius: 3px; background: var(--ur-ink); color: var(--ur-paper); font: inherit; font-size: 12px; font-weight: 700; cursor: pointer; }
.ur-save:hover:not(:disabled) { background: var(--ur-amber); }
.ur-save:disabled { cursor: not-allowed; opacity: 0.4; }
.ur-message { grid-column: 1 / -1; margin: -4px 0 0; font-size: 12px; line-height: 1.5; color: var(--ur-muted); }
.ur-message[data-kind="error"] { color: var(--ur-error); }
.ur-state { padding: 30px 22px; font-size: 14px; line-height: 1.6; color: var(--ur-muted); }
.ur-retry { margin-left: 12px; padding: 0; border: 0; background: transparent; color: var(--ur-ink); font: inherit; font-size: 13px; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
.ur-foot { margin: 20px 0 0; font-size: 13px; line-height: 1.6; color: var(--ur-muted); }
@media (max-width: 720px) {
  .ur-head { display: none; }
  .ur-row { grid-template-columns: 1fr 1fr; gap: 12px; padding: 18px; }
  .ur-account { grid-column: 1 / -1; }
  .ur-badge { justify-self: start; }
}
`

export default function UsersRolesView() {
  const { data: session, refetch: refetchSession } = authClient.useSession()
  const currentUserId = (session?.user as { id?: string } | undefined)?.id

  const [users, setUsers] = useState<AdminUser[]>([])
  const [drafts, setDrafts] = useState<Record<string, Role>>({})
  const [messages, setMessages] = useState<Record<string, { kind: "ok" | "error"; text: string }>>({})
  const [saving, setSaving] = useState<Record<string, boolean>>({})
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)

  const loadUsers = useCallback(async () => {
    setLoading(true)
    setLoadError(null)
    try {
      const response = await apiRequest<{ users: AdminUser[] }>("/api/v1/admin/users")
      setUsers(response.users)
      setDrafts(Object.fromEntries(response.users.map((user) => [user.id, user.role])))
    } catch (error) {
      setLoadError(error instanceof Error ? error.message : "Could not load users.")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadUsers()
  }, [loadUsers])

  async function saveRole(user: AdminUser) {
    const role = drafts[user.id] ?? user.role
    setSaving((current) => ({ ...current, [user.id]: true }))
    setMessages((current) => ({ ...current, [user.id]: { kind: "ok", text: "" } }))

    try {
      const updated = await apiRequest<AdminUser>(
        `/api/v1/admin/users/${encodeURIComponent(user.id)}/role`,
        { method: "PATCH", body: JSON.stringify({ role }) },
      )
      setUsers((current) => current.map((item) => (item.id === updated.id ? updated : item)))
      setDrafts((current) => ({ ...current, [updated.id]: updated.role }))
      setMessages((current) => ({
        ...current,
        [updated.id]: { kind: "ok", text: `Role set to ${updated.role}.` },
      }))
      if (updated.id === currentUserId) void refetchSession()
    } catch (error) {
      setMessages((current) => ({
        ...current,
        [user.id]: {
          kind: "error",
          text: error instanceof Error ? error.message : "Could not change the role.",
        },
      }))
    } finally {
      setSaving((current) => ({ ...current, [user.id]: false }))
    }
  }

  return (
    <section className="ur-root">
      <style>{styles}</style>
      <p className="ur-kicker">Administration</p>
      <h1 className="ur-heading">Users &amp; roles</h1>
      <p className="ur-intro">
        Set each account to Passenger, Operator, or Admin. Roles are stored on the server and apply at the next permission check.
      </p>

      <div className="ur-panel">
        {loading ? (
          <p className="ur-state">Loading accounts…</p>
        ) : loadError ? (
          <p className="ur-state">
            {loadError}
            <button className="ur-retry" type="button" onClick={() => void loadUsers()}>Retry</button>
          </p>
        ) : users.length === 0 ? (
          <p className="ur-state">No accounts yet.</p>
        ) : (
          <>
            <div className="ur-head" aria-hidden="true">
              <span>Account</span>
              <span>Current role</span>
              <span>Change to</span>
              <span />
            </div>
            {users.map((user) => {
              const message = messages[user.id]
              const pending = Boolean(saving[user.id])
              const unchanged = (drafts[user.id] ?? user.role) === user.role
              return (
                <div className="ur-row" key={user.id}>
                  <div className="ur-account">
                    <p className="ur-name">
                      {user.name}
                      {user.id === currentUserId ? <span className="ur-you">You</span> : null}
                    </p>
                    <p className="ur-email">{user.email}</p>
                  </div>
                  <span className="ur-badge">{user.role}</span>
                  <select
                    className="ur-select"
                    aria-label={`New role for ${user.name}`}
                    value={drafts[user.id] ?? user.role}
                    disabled={pending}
                    onChange={(event) => {
                      setDrafts((current) => ({
                        ...current,
                        [user.id]: event.target.value as Role,
                      }))
                      setMessages((current) => ({ ...current, [user.id]: { kind: "ok", text: "" } }))
                    }}
                  >
                    {ROLES.map((role) => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                  <button
                    className="ur-save"
                    type="button"
                    disabled={pending || unchanged}
                    aria-label={`Save role for ${user.name}`}
                    onClick={() => void saveRole(user)}
                  >
                    {pending ? "Saving…" : "Save"}
                  </button>
                  {message?.text ? (
                    <p className="ur-message" data-kind={message.kind} role={message.kind === "error" ? "alert" : "status"}>
                      {message.text}
                    </p>
                  ) : null}
                </div>
              )
            })}
          </>
        )}
      </div>

      <p className="ur-foot">Role checks are added to each staff screen as it is built.</p>
    </section>
  )
}
