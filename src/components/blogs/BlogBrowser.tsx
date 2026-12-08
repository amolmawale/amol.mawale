"use client";

import { useMemo, useState } from "react";
import { BlogCard } from "@/components/blogs/BlogCard";
import { cn } from "@/lib/utils";
import type { BlogSummary } from "@/types/content";

export function BlogBrowser({ posts }: { posts: BlogSummary[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = useMemo(
    () => [...new Set(posts.map((post) => post.category).filter(Boolean))],
    [posts],
  );

  const filtered = posts.filter((post) => {
    const haystack = `${post.title} ${post.description} ${post.tags.join(" ")}`.toLowerCase();
    const matchesQuery = haystack.includes(query.trim().toLowerCase());
    const matchesCategory = category === "All" || post.category === category;
    return matchesQuery && matchesCategory;
  });

  const browsingAll = query.trim() === "" && category === "All";
  const featured = browsingAll ? filtered.find((post) => post.featured) : undefined;
  const list = featured ? filtered.filter((post) => post.slug !== featured.slug) : filtered;

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div className="space-y-2">
          <label htmlFor="blog-search" className="text-sm font-medium">
            Search articles
          </label>
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="h-11 w-full rounded-xl border border-border bg-surface px-3 text-sm"
          />
        </div>
        {categories.length > 1 ? (
          <div role="group" aria-label="Article categories" className="flex flex-wrap gap-2">
            {["All", ...categories].map((item) => {
              const selected = category === item;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={selected}
                  className={cn(
                    "min-h-11 rounded-full border border-border px-4 text-sm",
                    selected ? "bg-foreground text-background" : "bg-surface text-muted",
                  )}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>
      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {filtered.length === 1 ? "1 article" : `${filtered.length} articles`}
      </p>
      {filtered.length === 0 ? (
        <p className="mt-8 text-muted">No articles match your search.</p>
      ) : (
        <div className="mt-8 space-y-6">
          {featured ? <BlogCard post={featured} featured heading="h2" /> : null}
          {list.length > 0 ? (
            <ul className="grid gap-5 md:grid-cols-2">
              {list.map((post) => (
                <li key={post.slug}>
                  <BlogCard post={post} />
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      )}
    </div>
  );
}
