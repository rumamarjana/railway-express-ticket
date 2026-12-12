import { createAuthClient } from "better-auth/react"
import { inferAdditionalFields } from "better-auth/client/plugins"

// Local dev calls the API server directly; production uses the same-origin
// /api/* rewrite configured in next.config.ts.
const apiUrl = process.env.NEXT_PUBLIC_API_URL

// Mirrors `user.additionalFields.role` from api/src/config/auth.ts so signup can
// submit the field and the client session exposes it (ADR-0011, dev phase only).
export const authClient = createAuthClient({
  baseURL: apiUrl ? `${apiUrl}/api/auth` : "/api/auth",
  plugins: [
    inferAdditionalFields({
      user: {
        role: { type: "string", required: true, input: true },
      },
    }),
  ],
})
