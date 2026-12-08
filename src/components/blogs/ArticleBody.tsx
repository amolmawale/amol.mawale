import { compileMDX } from "next-mdx-remote/rsc";
import { cacheLife } from "next/cache";
import { mdxComponents } from "@/components/blogs/mdx-components";
import { mdxCompileOptions } from "@/lib/mdx-options";

export async function ArticleBody({ source }: { source: string }) {
  "use cache";
  if (process.env.NODE_ENV === "production") {
    cacheLife("max");
  } else {
    cacheLife({ stale: 0, revalidate: 1, expire: 60 });
  }

  const { content } = await compileMDX({
    source,
    components: mdxComponents,
    options: {
      blockJS: true,
      blockDangerousJS: true,
      parseFrontmatter: false,
      mdxOptions: mdxCompileOptions,
    },
  });

  return content;
}
