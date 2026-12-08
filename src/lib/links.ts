import { getSiteUrl } from "@/lib/site";

export function isHttpUrl(value: string) {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

/** Same-site public file path. Rejects protocol-relative and parent-directory paths. */
export function isPublicPath(value: string) {
  return (
    value.startsWith("/") &&
    !value.startsWith("//") &&
    !value.includes("\\") &&
    !value.split("/").includes("..")
  );
}

export function absoluteUrl(path: string) {
  if (isHttpUrl(path)) return path;
  if (!isPublicPath(path)) return "";
  return `${getSiteUrl()}${path}`;
}
