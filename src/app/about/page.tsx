import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { profile } from "@/data/profile";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description: profile.introduction,
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="pt-16">
      <About heading="h1" />
    </div>
  );
}
