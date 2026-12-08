import type { MDXRemoteProps } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { rehypeMermaid } from "@/lib/rehype-mermaid";

type MdxOptions = NonNullable<NonNullable<MDXRemoteProps["options"]>["mdxOptions"]>;

export const mdxCompileOptions = {
  remarkPlugins: [remarkGfm],
  rehypePlugins: [
    rehypeSlug,
    rehypeMermaid,
    [
      rehypePrettyCode,
      {
        theme: {
          light: "github-light",
          dark: "github-dark-dimmed",
        },
        keepBackground: false,
      },
    ],
  ],
} as MdxOptions;
