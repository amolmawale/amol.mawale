import type { Metadata } from "next";
import { Skills } from "@/components/sections/Skills";
import { profile } from "@/data/profile";
import { getSkillGroups } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

const hasContent = getSkillGroups().length > 0;

export const metadata: Metadata = createPageMetadata({
  title: "Skills",
  description: `Technical skills published by ${profile.name}.`,
  path: "/skills",
  index: hasContent,
});

export default function SkillsPage() {
  return (
    <div className="pt-16">
      <Skills heading="h1" />
    </div>
  );
}
