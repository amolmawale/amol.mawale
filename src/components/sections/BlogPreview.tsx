import Link from "next/link";
import { BlogCard } from "@/components/blogs/BlogCard";
import { Section } from "@/components/ui/section";
import { getPublishedPosts } from "@/lib/blog";

export async function BlogPreview() {
  const posts = await getPublishedPosts();
  if (posts.length === 0) return null;
  const visible = posts.slice(0, 2);

  return (
    <Section id="blogs" eyebrow="Writing" title="Notes">
      <ul className="grid gap-5 md:grid-cols-2">
        {visible.map((post) => (
          <li key={post.slug}>
            <BlogCard post={post} heading="h3" />
          </li>
        ))}
      </ul>
      {posts.length > 2 ? (
        <p className="mt-6">
          <Link href="/blogs" className="inline-flex min-h-11 items-center text-sm hover:text-accent">
            All articles
          </Link>
        </p>
      ) : null}
    </Section>
  );
}
