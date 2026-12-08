"use client";

import { motion, useReducedMotion } from "motion/react";

export function AmbientScene() {
  const reduce = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="hero-wash absolute inset-0" />
      <div className="aurora absolute inset-0" />
      {!reduce ? (
        <>
          <motion.div
            className="orb orb-a absolute -top-16 left-[4%] size-48 rounded-full sm:-top-24 sm:left-[8%] sm:size-[28rem]"
            animate={{ x: [0, 40, -20, 0], y: [0, 30, -10, 0], scale: [1, 1.08, 0.96, 1] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="orb orb-b absolute top-[24%] right-[-20%] size-40 rounded-full sm:top-[28%] sm:right-[-8%] sm:size-[24rem]"
            animate={{ x: [0, -50, 20, 0], y: [0, -25, 35, 0], scale: [1, 0.92, 1.1, 1] }}
            transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="orb orb-c absolute bottom-[-8%] left-[30%] size-36 rounded-full sm:bottom-[-10%] sm:left-[35%] sm:size-[20rem]"
            animate={{ x: [0, 30, -40, 0], y: [0, -40, 10, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute inset-x-0 top-24 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
            animate={{ opacity: [0.2, 0.7, 0.2], scaleX: [0.7, 1, 0.7] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      ) : (
        <>
          <div className="orb orb-a absolute -top-24 left-[8%] size-[28rem] rounded-full opacity-70" />
          <div className="orb orb-b absolute top-[28%] right-[-8%] size-[24rem] rounded-full opacity-70" />
        </>
      )}
      <svg className="absolute inset-0 h-full w-full opacity-[0.14]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="dot-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dot-grid)" />
      </svg>
    </div>
  );
}
