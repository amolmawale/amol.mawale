import { ImageResponse } from "next/og";
import { OgTemplate } from "@/lib/og-template";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(<OgTemplate compact />, size);
}
