/**
 * Canonical origin for metadata, sitemap entries, and share links.
 * Prefer NEXT_PUBLIC_SITE_URL. On Cloudflare Pages, fall back to CF_PAGES_URL.
 * Local development uses localhost until a public URL is configured.
 */
export function getSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");

  const cloudflarePages = process.env.CF_PAGES_URL?.trim();
  if (cloudflarePages) return cloudflarePages.replace(/\/$/, "");

  return "http://localhost:3000";
}

export function getContactEndpoint() {
  return process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT?.trim() ?? "";
}
