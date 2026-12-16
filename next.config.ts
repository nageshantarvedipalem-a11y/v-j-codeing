import type { NextConfig } from "next";

/* Hosting is plain files (Hostinger subdomain, served by its web server), so
   the hosting build is a static export: STATIC_EXPORT=true. A base path is
   only needed when the site lives in a sub-folder (NEXT_PUBLIC_BASE_PATH). Cache Components and Partial Prefetching
   are off: static export does not support them, and every page here is
   prerendered from the in-memory catalogue anyway. */
const pages = process.env.STATIC_EXPORT === "true" || process.env.GITHUB_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  ...(pages
    ? {
        output: "export",
        basePath,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        // pieces new to the store use its own photos until they get local ones
        images: { remotePatterns: [{ protocol: "https", hostname: "viswajewels.com" }] },
      }),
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
