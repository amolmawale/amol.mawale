import { CopyCodeButton } from "@/components/blogs/CopyCodeButton";
import { MermaidDiagram } from "@/components/blogs/MermaidDiagram";
import { isHttpUrl } from "@/lib/links";

function MdxLink({ href = "", children, ...props }: React.ComponentProps<"a">) {
  const external = isHttpUrl(href);
  return (
    <a
      href={href}
      {...props}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
}

function MdxImage({ alt = "", src = "", ...props }: React.ComponentProps<"img">) {
  if (!src) return null;
  return (
    <figure>
      {/* Markdown images do not include width and height, so next/image cannot size them safely. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} {...props} />
      {alt ? <figcaption>{alt}</figcaption> : null}
    </figure>
  );
}

function MdxPre({
  children,
  ...props
}: React.ComponentProps<"pre"> & { "data-language"?: string }) {
  const language = props["data-language"];
  return (
    <div className="code-frame">
      <div className="code-toolbar">
        <span>{typeof language === "string" ? language : "Code"}</span>
        <CopyCodeButton />
      </div>
      <pre {...props}>{children}</pre>
    </div>
  );
}

function MermaidBlock({ children }: { children?: React.ReactNode }) {
  const chart = typeof children === "string" ? children : Array.isArray(children) ? children.join("") : String(children ?? "");
  return <MermaidDiagram chart={chart} />;
}

export const mdxComponents = {
  a: MdxLink,
  img: MdxImage,
  pre: MdxPre,
  "mermaid-block": MermaidBlock,
};
