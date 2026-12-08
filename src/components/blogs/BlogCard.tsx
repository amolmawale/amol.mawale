import Image from "next/image";
import Link from "next/link";
import { TagList } from "@/components/ui/tags";
import { formatDisplayDate } from "@/lib/format";
import { isPublicPath } from "@/lib/links";
import type { BlogSummary } from "@/types/content";

export function BlogCard({
  post,
  featured = false,
  heading = "h2",
}: {
  post: BlogSummary;
  featured?: boolean;
  heading?: "h2" | "h3";
}) {
  const cover = isPublicPath(post.coverImage) ? post.coverImage : "";
  const Title = heading;

  return (
    <article className="flex h-full flex-col border border-border bg-surface">
      <Link href={`/blogs/${post.slug}`} className="block">
        <div className="relative aspect-[16/9] overflow-hidden border-b border-border bg-elevated">
          {cover ? (
            cover.endsWith(".svg") ? (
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
                sizes="(min-width: 768px) 36rem, 100vw"
                className="object-cover"
              />
            )
          ) : (
            <div className="flex h-full items-end p-5">
              <p className="font-serif text-5xl text-muted">{post.title.slice(0, 1)}</p>
            </div>
          )}
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs tracking-wide text-muted uppercase">
          {featured ? "Featured · " : ""}
          {post.category}
        </p>
        <Title className={featured ? "mt-2 font-serif text-3xl" : "mt-2 text-xl font-medium"}>
          <Link href={`/blogs/${post.slug}`} className="hover:text-accent">
            {post.title}
          </Link>
        </Title>
        <p className="mt-3 text-sm leading-6 text-muted">{post.description}</p>
        <p className="mt-4 text-sm text-muted">
          {formatDisplayDate(post.date)} · {post.readingTime}
        </p>
        <div className="mt-4">
          <TagList items={post.tags} />
        </div>
      </div>
    </article>
  );
}
