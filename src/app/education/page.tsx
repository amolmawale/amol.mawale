import type { Metadata } from "next";
import { Education } from "@/components/sections/Education";
import { getEducation } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

const hasContent = getEducation().length > 0;

export const metadata: Metadata = createPageMetadata({
  title: "Education",
  description:
    "Bachelor of Engineering in Mechanical Engineering from Prof. Ram Meghe Institute of Technology and Research, Badnera, Amravati.",
  path: "/education",
  index: hasContent,
});

export default function EducationPage() {
  return (
    <div className="pt-16">
      <Education heading="h1" />
    </div>
  );
}
