import { visit } from "unist-util-visit";

type HastNode = {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
  value?: string;
};

function collectText(node: HastNode): string {
  if (node.type === "text") return node.value ?? "";
  if (!node.children) return "";
  return node.children.map(collectText).join("");
}

/**
 * Convert ```mermaid fences into <mermaid-block> elements before syntax highlighting.
 */
export function rehypeMermaid() {
  return (tree: HastNode) => {
    visit(tree, "element", (node: HastNode, index, parent: HastNode | undefined) => {
      if (node.tagName !== "pre" || index == null || !parent?.children) return;
      const code = node.children?.find((child) => child.tagName === "code");
      if (!code) return;

      const className = code.properties?.className;
      const classes = Array.isArray(className) ? className.map(String) : [];
      if (!classes.includes("language-mermaid")) return;

      const chart = collectText(code).trim();
      parent.children[index] = {
        type: "element",
        tagName: "mermaid-block",
        properties: {},
        children: [{ type: "text", value: chart }],
      };
    });
  };
}
