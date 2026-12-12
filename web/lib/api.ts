// Local dev calls the API server directly; production uses the same-origin
// /api/* rewrite configured in next.config.ts (same split as auth-client.ts).
const apiOrigin = process.env.NEXT_PUBLIC_API_URL ?? ""

export function apiPath(path: string): string {
  return `${apiOrigin}${path}`
}

type ApiError = { error?: { code?: string; message?: string } }

export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(apiPath(path), {
    ...init,
    credentials: "include",
    headers: { "Content-Type": "application/json", ...init?.headers },
  })

  const payload = (await response.json().catch(() => null)) as T & ApiError | null

  if (!response.ok) {
    throw new Error(payload?.error?.message ?? `Request failed (${response.status}).`)
  }

  return payload as T
}
