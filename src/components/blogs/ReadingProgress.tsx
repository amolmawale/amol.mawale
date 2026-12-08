"use client";

import { useEffect, useState } from "react";

export function ReadingProgress() {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const article = document.getElementById("article-body");
    if (!article) return;

    const update = () => {
      const rect = article.getBoundingClientRect();
      const total = article.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), Math.max(total, 0));
      const progress = total <= 0 ? 0 : Math.round((scrolled / total) * 100);
      setValue(progress);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      className="fixed inset-x-0 top-0 z-[60] h-0.5"
      role="progressbar"
      aria-label="Reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
    >
      <div className="h-full bg-accent" style={{ width: `${value}%` }} />
    </div>
  );
}
