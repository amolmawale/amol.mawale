import type { Metadata } from "next";
import { BlogBrowser } from "@/components/blogs/BlogBrowser";
import { Container } from "@/components/ui/container";
import { EmptyNote } from "@/components/ui/empty-note";
import { profile } from "@/data/profile";
import { getPublishedPosts, toSummary } from "@/lib/blog";
import { createPageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const posts = await getPublishedPosts();
  return createPageMetadata({
    title: "Blog",
    description: `Articles by ${profile.name}.`,
    path: "/blogs",
    index: posts.length > 0,
  });
}

export default async function BlogsPage() {
  const posts = await getPublishedPosts();

  return (
    <div className="pt-16">
      <section className="border-t border-border py-20 md:py-28">
        <Container>
          <p className="eyebrow">Writing</p>
          <h1 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">Blog</h1>
          <div className="mt-10">
            {posts.length === 0 ? (
              <EmptyNote>No articles have been published.</EmptyNote>
            ) : (
              <BlogBrowser posts={posts.map(toSummary)} />
            )}
          </div>
        </Container>
      </section>
    </div>
  );
}
