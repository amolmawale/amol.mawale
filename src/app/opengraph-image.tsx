import { ImageResponse } from "next/og";
import { OgTemplate } from "@/lib/og-template";

export const alt = "Amol Mawale, Senior Backend Developer, Navi Mumbai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<OgTemplate />, size);
}
