import type { NextConfig } from "next";

const DEFAULT_API_ORIGIN = "http://localhost:4000";

function getApiOrigin(): string {
  const configured =
    process.env.API_ORIGIN?.trim() ||
    process.env.BACKEND_INTERNAL_URL?.trim();
  if (!configured) {
    return DEFAULT_API_ORIGIN;
  }
  return configured.replace(/\/+$/, "");
}

const nextConfig: NextConfig = {
  async rewrites() {
    const apiOrigin = getApiOrigin();
    return {
      beforeFiles: [
        {
          source: "/",
          destination: "/landing.html",
        },
        {
          source: "/signin",
          destination: "/signin.html",
        },
        {
          source: "/signup",
          destination: "/signup.html",
        },
      ],
      afterFiles: [
        {
          source: "/api/:path*",
          destination: `${apiOrigin}/api/:path*`,
        },
      ],
    };
  },
};

export default nextConfig;
