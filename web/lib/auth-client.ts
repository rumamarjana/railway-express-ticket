import { createAuthClient } from "better-auth/react"

// Local dev calls the API server directly; production uses the same-origin
// /api/* rewrite configured in next.config.ts.
const apiUrl = process.env.NEXT_PUBLIC_API_URL

export const authClient = createAuthClient({
  baseURL: apiUrl ? `${apiUrl}/api/auth` : "/api/auth",
})
