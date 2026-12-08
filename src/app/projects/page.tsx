import type { Metadata } from "next";
import { Projects } from "@/components/sections/Projects";
import { profile } from "@/data/profile";
import { getProjects } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

const hasContent = getProjects().length > 0;

export const metadata: Metadata = createPageMetadata({
  title: "Projects",
  description: `Projects by ${profile.name}, a ${profile.role.toLowerCase()} based in ${profile.location.label}.`,
  path: "/projects",
  index: hasContent,
});

export default function ProjectsPage() {
  return (
    <div className="pt-16">
      <Projects heading="h1" />
    </div>
  );
}
