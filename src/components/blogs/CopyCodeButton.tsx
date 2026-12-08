"use client";

import { useState } from "react";

export function CopyCodeButton() {
  const [label, setLabel] = useState("Copy");

  async function onCopy(event: React.MouseEvent<HTMLButtonElement>) {
    const pre = event.currentTarget.closest(".code-frame")?.querySelector("pre");
    const text = pre?.innerText ?? "";
    if (!text) {
      setLabel("Unavailable");
      return;
    }

    try {
      await navigator.clipboard.writeText(text);
      setLabel("Copied");
    } catch {
      setLabel("Copy failed");
    }

    window.setTimeout(() => setLabel("Copy"), 2000);
  }

  return (
    <button type="button" className="min-h-8 px-2 text-foreground" onClick={onCopy}>
      {label}
    </button>
  );
}
