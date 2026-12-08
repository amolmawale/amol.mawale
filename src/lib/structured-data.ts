import { education } from "@/data/education";
import { profile } from "@/data/profile";
import { getSkillNames } from "@/lib/content";
import { isPublicPath } from "@/lib/links";
import { getSiteUrl } from "@/lib/site";
import { getSocialLinks } from "@/lib/socials";
import type { BlogPost } from "@/types/content";

export function personJsonLd() {
  const url = getSiteUrl();
  const school = education.find((item) => item.institution.trim());
  const skills = getSkillNames();
  const sameAs = getSocialLinks().map((item) => item.href);

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    givenName: profile.givenName,
    familyName: profile.familyName,
    jobTitle: profile.role,
    email: `mailto:${profile.email}`,
    ...(profile.phoneHref ? { telephone: profile.phone } : {}),
    url,
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.location.city,
      addressCountry: profile.location.country,
    },
    ...(school
      ? {
          alumniOf: {
            "@type": "CollegeOrUniversity",
            name: school.institution,
            address: school.location,
          },
        }
      : {}),
    ...(profile.photo && isPublicPath(profile.photo) ? { image: `${url}${profile.photo}` } : {}),
    ...(skills.length > 0 ? { knowsAbout: skills } : {}),
    sameAs,
  };
}

export function articleJsonLd(post: BlogPost) {
  const url = `${getSiteUrl()}/blogs/${post.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: {
      "@type": "Person",
      name: post.author,
      url: getSiteUrl(),
    },
    mainEntityOfPage: url,
    url,
    ...(post.tags.length > 0 ? { keywords: post.tags.join(", ") } : {}),
    ...(post.coverImage && isPublicPath(post.coverImage)
      ? { image: `${getSiteUrl()}${post.coverImage}` }
      : {}),
  };
}
