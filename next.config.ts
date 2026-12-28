import type { NextConfig } from "next";

const isPages = process.env.GITHUB_PAGES === "true";

const config: NextConfig = {
  poweredByHeader: false,
  agentRules: false,
  outputFileTracingRoot: import.meta.dirname,
  turbopack: { root: import.meta.dirname },
  experimental: { agentUpgrade: false },
  ...(isPages
    ? {
        output: "export",
        basePath: "/shade-architecture",
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        images: {
          formats: ["image/avif", "image/webp"],
          deviceSizes: [480, 640, 828, 1080, 1440, 1920, 2400],
          imageSizes: [96, 200, 320],
          qualities: [72, 80],
          minimumCacheTTL: 60 * 60 * 24 * 365,
        },
      }),
};

export default config;
