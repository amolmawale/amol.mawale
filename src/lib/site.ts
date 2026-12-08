/**
 * Canonical origin for metadata, sitemap entries, and share links.
 * Prefer NEXT_PUBLIC_SITE_URL. On Vercel, fall back to the deployment host.
 * Local development uses localhost until a public URL is configured.
 */
export function getSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");

  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) return `https://${vercel.replace(/^https?:\/\//, "").replace(/\/$/, "")}`;

  return "http://localhost:3000";
}

export function getContactEndpoint() {
  return process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT?.trim() ?? "";
}
