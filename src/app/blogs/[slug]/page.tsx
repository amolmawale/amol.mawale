import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleBody } from "@/components/blogs/ArticleBody";
import { BlogCard } from "@/components/blogs/BlogCard";
import { ReadingProgress } from "@/components/blogs/ReadingProgress";
import { ShareLinks } from "@/components/blogs/ShareLinks";
import { TableOfContents } from "@/components/blogs/TableOfContents";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/container";
import { TagList } from "@/components/ui/tags";
import {
  getPublishedPost,
  getPublishedPosts,
  neighboringPosts,
  relatedPosts,
  toSummary,
} from "@/lib/blog";
import { formatDisplayDate } from "@/lib/format";
import { isPublicPath } from "@/lib/links";
import { createPageMetadata } from "@/lib/metadata";
import { articleJsonLd } from "@/lib/structured-data";
import Image from "next/image";

export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  if (posts.length === 0) return [{ slug: "__placeholder__" }];
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(props: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  if (slug === "__placeholder__") {
    return { title: "Article", robots: { index: false, follow: false } };
  }
  const post = await getPublishedPost(slug);
  if (!post) return { title: "Article" };

  return {
    ...createPageMetadata({
      title: post.title,
      description: post.description,
      path: `/blogs/${post.slug}`,
      type: "article",
      image: isPublicPath(post.coverImage) ? post.coverImage : undefined,
    }),
    authors: [{ name: post.author }],
    openGraph: {
      title: post.title,
      description: post.description,
      url: `/blogs/${post.slug}`,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
      ...(isPublicPath(post.coverImage) ? { images: [post.coverImage] } : {}),
    },
  };
}

async function Article(props: PageProps<"/blogs/[slug]">) {
  const { slug } = await props.params;
  if (slug === "__placeholder__") notFound();
  const posts = await getPublishedPosts();
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();

  const cover = isPublicPath(post.coverImage) ? post.coverImage : "";
  const neighbors = neighboringPosts(posts, post.slug);
  const related = relatedPosts(posts, post);

  return (
    <>
      <ReadingProgress />
      <JsonLd data={articleJsonLd(post)} />
      <article className="border-t border-border py-16 md:py-24">
        <Container>
          <p>
            <Link href="/blogs" className="inline-flex min-h-11 items-center text-sm text-muted hover:text-foreground">
              All articles
            </Link>
          </p>
          <p className="eyebrow mt-6">{post.category}</p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl tracking-tight text-balance sm:text-6xl">{post.title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-pretty text-muted">{post.description}</p>
          <p className="mt-4 text-sm text-muted">
            {post.author} · {formatDisplayDate(post.date)} · {post.readingTime}
          </p>
          <div className="mt-4">
            <TagList items={post.tags} />
          </div>
          {cover ? (
            <div className="relative mt-8 aspect-[16/9] overflow-hidden border border-border bg-elevated">
              {cover.endsWith(".svg") ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={cover}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <Image
                  src={cover}
                  alt=""
                  fill
                  priority
                  sizes="72rem"
                  className="object-cover"
                />
              )}
            </div>
          ) : null}
          <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_16rem]">
            <div id="article-body" className="prose-blog min-w-0">
              <ArticleBody source={post.content} />
            </div>
            <TableOfContents items={post.toc} />
          </div>
          <div className="mt-12 border-t border-border pt-6">
            <ShareLinks title={post.title} slug={post.slug} />
          </div>
          <nav aria-label="Adjacent articles" className="mt-10 grid gap-4 sm:grid-cols-2">
            {neighbors.previous ? (
              <Link href={`/blogs/${neighbors.previous.slug}`} className="border border-border p-4 hover:bg-surface">
                <span className="text-xs tracking-wide text-muted uppercase">Previous</span>
                <span className="mt-2 block font-medium">{neighbors.previous.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {neighbors.next ? (
              <Link href={`/blogs/${neighbors.next.slug}`} className="border border-border p-4 text-right hover:bg-surface">
                <span className="text-xs tracking-wide text-muted uppercase">Next</span>
                <span className="mt-2 block font-medium">{neighbors.next.title}</span>
              </Link>
            ) : null}
          </nav>
          {related.length > 0 ? (
            <section className="mt-14" aria-labelledby="related-title">
              <h2 id="related-title" className="font-serif text-3xl">
                Related articles
              </h2>
              <ul className="mt-6 grid gap-5 md:grid-cols-2">
                {related.map((item) => (
                  <li key={item.slug}>
                    <BlogCard post={toSummary(item)} heading="h3" />
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </Container>
      </article>
    </>
  );
}

export default function BlogArticlePage(props: PageProps<"/blogs/[slug]">) {
  return (
    <div className="pt-16">
      <Suspense fallback={<p className="px-5 py-24 text-muted">Loading article…</p>}>
        <Article {...props} />
      </Suspense>
    </div>
  );
}
