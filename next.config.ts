import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Emit a fully static site into `out/` so it can be hosted on GitHub Pages
  // (and still works on Vercel).
  output: "export",
  // `/about` -> `/about/index.html`, matching the URLs in sitemap.xml.
  trailingSlash: true,
  images: {
    // The default image optimizer needs a server; GitHub Pages is static-only.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
