# Next.js template

This is a Next.js template with shadcn/ui.

## Adding components

To add components to your app, run the following command:

```bash
npx shadcn@latest add button
```

This will place the ui components in the `components` directory.

## Using components

To use the components in your app, import them as follows:

```tsx
import { Button } from "@/components/ui/button";
```

## Auth API wiring

The browser talks to Better Auth at `/api/auth/*` on the web origin.

Run both dev servers: `npm run dev` in `api/` (MongoDB + Better Auth on port 5000) and `npm run dev` in `web/` (port 3000). A signup submitted with only the web server running will fail with a connection error.

- **Local development:** keep `NEXT_PUBLIC_API_URL=http://localhost:5000` in `web/.env.local` so the client calls the API server directly. The API server allows credentials from `WEB_URL`.
- **Production:** leave `NEXT_PUBLIC_API_URL` unset and set the server-side `API_URL` to the API deployment origin. `next.config.ts` then proxies `/api/*` to it, keeping session cookies first-party.
- On the API deployment set `BETTER_AUTH_URL` and `WEB_URL` to the **web** deployment origin, plus `MONGODB_URI` and `BETTER_AUTH_SECRET`. Keep `api/.env` local only; it is gitignored.
