import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain website to /out that any host can serve.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  // Projects/ has its own package-lock.json; pin the root to this app.
  turbopack: { root: __dirname },
};

export default nextConfig;
