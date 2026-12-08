import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { profile } from "@/data/profile";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description: `Contact ${profile.name}, a ${profile.role.toLowerCase()} based in ${profile.location.label}.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="pt-16">
      <Contact heading="h1" />
    </div>
  );
}
