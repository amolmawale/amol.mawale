"use client";

import { useEffect, useId, useState } from "react";

export function MermaidDiagram({ chart }: { chart: string }) {
  const reactId = useId().replace(/:/g, "");
  const [svg, setSvg] = useState("");
  const [failed, setFailed] = useState(false);
  const source = chart.trim();

  useEffect(() => {
    let active = true;

    async function renderDiagram() {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "neutral",
          fontFamily: "inherit",
        });
        const { svg: rendered } = await mermaid.render(`mermaid-${reactId}`, source);
        if (active) {
          setSvg(rendered);
          setFailed(false);
        }
      } catch {
        if (active) setFailed(true);
      }
    }

    void renderDiagram();
    return () => {
      active = false;
    };
  }, [reactId, source]);

  if (failed) {
    return (
      <pre className="code-frame overflow-x-auto p-4 text-sm text-muted">
        <code>{source}</code>
      </pre>
    );
  }

  if (!svg) {
    return <p className="text-sm text-muted">Loading diagram…</p>;
  }

  return (
    <div
      className="mermaid-frame my-6 overflow-x-auto rounded-xl border border-border bg-surface p-4"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
