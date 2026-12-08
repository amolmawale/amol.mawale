import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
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

// Local bindings helper for `next dev` only.
// Calling this during `next build` makes Miniflare/workerd spawn on Windows,
// which fails here with "spawn UNKNOWN" under Application Control.
if (process.argv.includes("dev")) {
  const { initOpenNextCloudflareForDev } = require("@opennextjs/cloudflare") as typeof import("@opennextjs/cloudflare");
  initOpenNextCloudflareForDev();
}
