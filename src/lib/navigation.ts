import { getCredentialGroups } from "@/lib/content";
import type { NavItem } from "@/types/content";

/**
 * Multi-page navigation. Every core destination uses a dedicated route.
 * Experience, skills, projects, and blogs stay visible even when empty so
 * the site reads as a multi-page product, not a single scrolling page.
 */
export async function getNavItems(): Promise<NavItem[]> {
  const items: NavItem[] = [
    { href: "/", label: "Home", id: "home" },
    { href: "/about", label: "About", id: "about" },
    { href: "/education", label: "Education", id: "education" },
    { href: "/experience", label: "Experience", id: "experience" },
    { href: "/skills", label: "Skills", id: "skills" },
    { href: "/projects", label: "Projects", id: "projects" },
    { href: "/blogs", label: "Blogs", id: "blogs" },
    { href: "/contact", label: "Contact", id: "contact" },
  ];

  if (getCredentialGroups().length > 0) {
    items.splice(7, 0, { href: "/credentials", label: "Credentials", id: "credentials" });
  }

  return items;
}
