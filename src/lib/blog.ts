import { compileMDX } from "next-mdx-remote/rsc";
import { cacheLife } from "next/cache";
import fs from "node:fs";
import path from "node:path";
import GithubSlugger from "github-slugger";
import matter from "gray-matter";
import readingTime from "reading-time";
import { z } from "zod";
import { mdxCompileOptions } from "@/lib/mdx-options";
import { profile } from "@/data/profile";
import { dateValue } from "@/lib/format";
import type { BlogPost, BlogSummary, TocItem } from "@/types/content";

const blogDirectory = path.join(process.cwd(), "content", "blogs");
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const frontmatterSchema = z.object({
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  date: z.string().trim().min(1),
  category: z.string().trim().min(1).default("Notes"),
  tags: z.array(z.string().trim().min(1)).default([]),
  featured: z.boolean().default(false),
  coverImage: z.string().trim().default(""),
  author: z.string().trim().min(1).default(profile.name),
  published: z.boolean().default(false),
});

function extractToc(markdown: string): TocItem[] {
  const slugger = new GithubSlugger();
  const items: TocItem[] = [];
  let inFence = false;

  for (const line of markdown.split(/\r?\n/)) {
    if (line.trimStart().startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const match = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;

    const depth = match[1].length;
    const text = match[2]
      .replace(/\[(.*?)\]\([^)]*\)/g, "$1")
      .replace(/[*_`]/g, "")
      .trim();
    const id = slugger.slug(text);
    if (depth === 2 || depth === 3) {
      items.push({ id, text, depth });
    }
  }

  return items;
}

function readPostFile(fileName: string): BlogPost {
  const slug = fileName.replace(/\.mdx?$/, "");
  if (!slugPattern.test(slug)) {
    throw new Error(
      `Blog file "${fileName}" needs a lowercase hyphenated name, for example "understanding-react.mdx".`,
    );
  }

  const raw = fs.readFileSync(path.join(blogDirectory, fileName), "utf8");
  const parsed = matter(raw);
  const frontmatter = frontmatterSchema.safeParse(parsed.data);

  if (!frontmatter.success) {
    throw new Error(
      `Invalid frontmatter in content/blogs/${fileName}: ${frontmatter.error.message}`,
    );
  }

  const data = frontmatter.data;
  return {
    slug,
    title: data.title,
    description: data.description,
    date: data.date,
    category: data.category,
    tags: data.tags,
    featured: data.featured,
    coverImage: data.coverImage,
    author: data.author,
    published: data.published,
    readingTime: readingTime(parsed.content).text,
    content: parsed.content,
    toc: extractToc(parsed.content),
  };
}

export async function getAllPosts() {
  "use cache";
  if (process.env.NODE_ENV === "production") {
    cacheLife("max");
  } else {
    cacheLife({ stale: 0, revalidate: 1, expire: 60 });
  }

  if (!fs.existsSync(blogDirectory)) return [];

  const posts = fs
    .readdirSync(blogDirectory)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"))
    .map(readPostFile)
    .sort((a, b) => dateValue(b.date) - dateValue(a.date));

  for (const post of posts) {
    await compileMDX({
      source: post.content,
      options: {
        blockJS: true,
        blockDangerousJS: true,
        parseFrontmatter: false,
        mdxOptions: mdxCompileOptions,
      },
    });
  }

  return posts;
}

export async function getPublishedPosts() {
  const posts = await getAllPosts();
  return posts.filter((post) => post.published);
}

export function toSummary(post: BlogPost): BlogSummary {
  return {
    slug: post.slug,
    title: post.title,
    description: post.description,
    date: post.date,
    category: post.category,
    tags: post.tags,
    featured: post.featured,
    coverImage: post.coverImage,
    author: post.author,
    readingTime: post.readingTime,
    published: post.published,
  };
}

export async function getPublishedPost(slug: string) {
  const posts = await getPublishedPosts();
  return posts.find((post) => post.slug === slug) ?? null;
}

export function neighboringPosts(posts: BlogPost[], slug: string) {
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: posts[index + 1] ?? null,
    next: posts[index - 1] ?? null,
  };
}

export function relatedPosts(posts: BlogPost[], current: BlogPost) {
  return posts
    .filter((post) => post.slug !== current.slug && post.category === current.category)
    .slice(0, 2);
}
