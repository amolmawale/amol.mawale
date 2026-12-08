import { defineCloudflareConfig } from "@opennextjs/cloudflare";

/**
 * OpenNext runs `npm run build` by default. This project uses
 * `npm run build` -> `opennextjs-cloudflare build` for Cloudflare Workers Builds,
 * so we point OpenNext at the plain Next.js script to avoid recursion.
 */
const config = {
  ...defineCloudflareConfig(),
  buildCommand: "npm run build:next",
};

export default config;
