import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/blog";
import { getProjects, hasCredentials } from "@/lib/content";
import { getSiteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = getSiteUrl();
  const posts = await getPublishedPosts();
  const projects = getProjects();
  const entries: MetadataRoute.Sitemap = [
    { url: site, changeFrequency: "monthly", priority: 1 },
    { url: `${site}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site}/education`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${site}/experience`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site}/skills`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site}/projects`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site}/blogs`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${site}/contact`, changeFrequency: "yearly", priority: 0.7 },
  ];

  if (hasCredentials()) {
    entries.push({ url: `${site}/credentials`, changeFrequency: "monthly", priority: 0.5 });
  }

  projects.forEach((project) => {
    entries.push({
      url: `${site}/projects/${project.slug}`,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  });

  posts.forEach((post) => {
    entries.push({
      url: `${site}/blogs/${post.slug}`,
      lastModified: post.date,
      changeFrequency: "yearly",
      priority: 0.6,
    });
  });

  return entries;
}
