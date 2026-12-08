import type { CredentialRecord } from "@/types/content";

/**
 * Credentials and accomplishments from the verified resume.
 */

export const certifications: CredentialRecord[] = [];
export const courses: CredentialRecord[] = [];
export const achievements: CredentialRecord[] = [
  {
    title: "Employee of the Month",
    issuer: "Four Pillars Infotech India Pvt Ltd",
    date: "2025-05-01",
    description:
      "Chosen as Employee of the Month for effective time management and consistently completing tasks on time.",
    url: "",
    image: "",
  },
];
export const hackathons: CredentialRecord[] = [];
export const awards: CredentialRecord[] = [];
export const openSource: CredentialRecord[] = [];
export const accomplishments: CredentialRecord[] = [];

export const credentialGroups: { id: string; label: string; items: CredentialRecord[] }[] = [
  { id: "certifications", label: "Certifications", items: certifications },
  { id: "courses", label: "Courses", items: courses },
  { id: "achievements", label: "Achievements", items: achievements },
  { id: "hackathons", label: "Hackathons", items: hackathons },
  { id: "awards", label: "Awards", items: awards },
  { id: "open-source", label: "Open source", items: openSource },
  { id: "accomplishments", label: "Technical accomplishments", items: accomplishments },
];
