import { cache } from "react"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

import { isRole, type Role } from "@/lib/roles"

export type SessionIdentity = { userId: string; role: Role }

type SessionResponse = {
  user?: { id?: unknown; role?: unknown }
} | null

function apiOrigin(): string {
  // Dev talks to the standalone API; production uses the same-origin /api/*
  // rewrite, whose destination is API_URL on the web deployment.
  const raw = process.env.NEXT_PUBLIC_API_URL ?? process.env.API_URL ?? ""
  return raw.replace(/\/+$/, "")
}

/**
 * Verifies the session against the auth server on every call. The role comes
 * from the server-owned Better Auth session, never from client input.
 */
export const getSessionIdentity = cache(async (): Promise<SessionIdentity | null> => {
  const origin = apiOrigin()
  if (!origin) return null

  const cookie = (await cookies()).toString()
  if (!cookie) return null

  const response = await fetch(`${origin}/api/auth/get-session`, {
    headers: { cookie },
    cache: "no-store",
  })
  if (!response.ok) return null

  const payload = (await response.json().catch(() => null)) as SessionResponse
  const user = payload?.user
  if (!user || typeof user.id !== "string" || !isRole(user.role)) return null

  return { userId: user.id, role: user.role }
})

export async function requireSession(): Promise<SessionIdentity> {
  const session = await getSessionIdentity()
  if (!session) redirect("/signin")
  return session
}

export async function requireRole(...allowed: Role[]): Promise<SessionIdentity> {
  const session = await requireSession()
  if (!allowed.includes(session.role)) redirect("/dashboard")
  return session
}
