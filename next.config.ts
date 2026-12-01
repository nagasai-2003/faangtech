import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain website to /out that any host can serve.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  // Projects/ has its own package-lock.json; pin the root to this app.
  turbopack: { root: __dirname },
  // `next dev` doesn't serve public/admin/index.html for the bare folder URL, so /admin/ 404s locally.
  // Static hosts (Netlify) do this on their own, so the rewrite is only needed (and only allowed) in dev.
  ...(process.env.NODE_ENV === "development" && {
    rewrites: async () => [{ source: "/admin", destination: "/admin/index.html" }],
  }),
};

export default nextConfig;
