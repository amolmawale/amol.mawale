import type { Metadata } from "next";
import { Credentials } from "@/components/sections/Credentials";
import { hasCredentials } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Credentials",
  description: "Certifications, courses, and achievements for Amol Mawale.",
  path: "/credentials",
  index: hasCredentials(),
});

export default function CredentialsPage() {
  return (
    <div className="pt-16">
      <Credentials heading="h1" />
    </div>
  );
}
