import type { NextConfig } from "next"

// In production, the browser calls same-origin /api/* and Next.js proxies it
// to the separate API deployment. Set API_URL on the web deployment only.
const apiUrl = process.env.API_URL

const nextConfig: NextConfig = {
  async rewrites() {
    if (!apiUrl) return []

    return {
      beforeFiles: [
        {
          source: "/api/:path*",
          destination: `${apiUrl}/api/:path*`,
        },
      ],
    }
  },
}

export default nextConfig
