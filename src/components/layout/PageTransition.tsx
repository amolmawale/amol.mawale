"use client";

import { ViewTransition } from "react";

export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition default="page-fade" enter="page-enter" exit="page-exit">
      {children}
    </ViewTransition>
  );
}
