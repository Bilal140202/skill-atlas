import type { NextConfig } from "next";

/**
 * Sandbox/dev runs standalone (auto dev server).
 * CI/GitHub Pages runs static export: BUILD_STATIC=1 + NEXT_PUBLIC_BASE_PATH=/signal-noise
 */
const isStatic = process.env.BUILD_STATIC === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  ...(isStatic
    ? { output: "export" as const, basePath, distDir: ".next-static", images: { unoptimized: true } }
    : { output: "standalone" as const }),
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
