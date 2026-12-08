"use client";

import { motion, useReducedMotion } from "motion/react";

export function FloatingRing({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <motion.div
        className="absolute inset-[-18%] rounded-full border border-accent/25"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute inset-[-8%] rounded-full border border-dashed border-border"
        animate={reduce ? undefined : { rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />
      <motion.span
        className="absolute top-0 left-1/2 size-2 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_18px_var(--accent)]"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "50% 12.5rem" }}
      />
    </div>
  );
}
