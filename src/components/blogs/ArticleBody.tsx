import { compileMDX } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/blogs/mdx-components";
import { mdxCompileOptions } from "@/lib/mdx-options";

export async function ArticleBody({ source }: { source: string }) {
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
