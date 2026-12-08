import type { Metadata } from "next";
import { Experience } from "@/components/sections/Experience";
import { profile } from "@/data/profile";
import { getExperience } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

const hasContent = getExperience().length > 0;

export const metadata: Metadata = createPageMetadata({
  title: "Experience",
  description: `Professional experience of ${profile.name}.`,
  path: "/experience",
  index: hasContent,
});

export default function ExperiencePage() {
  return (
    <div className="pt-16">
      <Experience heading="h1" />
    </div>
  );
}
