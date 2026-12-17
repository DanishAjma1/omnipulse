import type { NextConfig } from "next";

const consoleAppBaseUrl = (
  process.env.NEXT_PUBLIC_CONSOLE_URL ||
  (process.env.NODE_ENV === "production"
    ? "https://omnipulse-agency-console.vercel.app"
    : "http://localhost:5173")
).replace(/\/$/, "");

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      {
        source: "/f/:slug",
        destination: `${consoleAppBaseUrl}/funnels/:slug`,
        permanent: false,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
