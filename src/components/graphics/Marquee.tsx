"use client";

import { useReducedMotion } from "motion/react";

export function Marquee({ items }: { items: string[] }) {
  const reduce = useReducedMotion();
  const sequence = [...items, ...items];

  return (
    <div className="marquee relative overflow-hidden border-y border-border/80 py-4" aria-hidden="true">
      <div className={reduce ? "flex gap-10 px-5" : "marquee-track flex w-max gap-10"}>
        {sequence.map((item, index) => (
          <span key={`${item}-${index}`} className="font-serif text-2xl text-muted/80 italic sm:text-3xl">
            {item}
            <span className="mx-5 text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
