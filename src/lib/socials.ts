import { profile } from "@/data/profile";
import { isHttpUrl } from "@/lib/links";

export type SocialLink = {
  label: string;
  href: string;
};

export function getSocialLinks(): SocialLink[] {
  return [
    { label: "GitHub", href: profile.github },
    { label: "LinkedIn", href: profile.linkedin },
    { label: "Instagram", href: profile.instagram },
    { label: "Code and Kala", href: profile.agencyInstagram },
  ].filter((item) => isHttpUrl(item.href));
}
