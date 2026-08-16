import type { NextConfig } from "next"

function getBackendUrl(): string {
  const raw =
    process.env.BACKEND_INTERNAL_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:5000"

  let clean = raw.trim().replace(/\/+$/, "")

  if (clean.endsWith("/api")) {
    clean = clean.slice(0, -4).replace(/\/+$/, "")
  }

  return clean
}

const backendUrl = getBackendUrl()

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "picsum.photos" },
    ],
  },
  async rewrites() {
    return [
      { source: "/api/:path*", destination: `${backendUrl}/api/:path*` },
    ]
  },
}

export default nextConfig