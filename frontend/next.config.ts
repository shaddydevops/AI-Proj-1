import type { NextConfig } from "next";

const API_DEV_URL = process.env.API_DEV_URL ?? "http://127.0.0.1:8000";

const nextConfig: NextConfig = {
  // Local dev only: proxy /api/* to uvicorn. On Vercel, vercel.json routes
  // /api/* to the Python function instead.
  async rewrites() {
    if (process.env.NODE_ENV !== "development") return [];
    return [{ source: "/api/:path*", destination: `${API_DEV_URL}/api/:path*` }];
  },
};

export default nextConfig;
