import type { NextConfig } from "next";

// Static export so the site can be hosted on GitHub Pages (and Cloudflare Pages).
// basePath is "/mission" on GitHub Pages (project site lives under /mission/),
// and empty locally / on a root domain — controlled by NEXT_PUBLIC_BASE_PATH.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "img.youtube.com" },
    ],
  },
};

export default nextConfig;
