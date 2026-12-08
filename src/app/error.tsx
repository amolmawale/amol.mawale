"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="px-5 py-32">
      <p className="eyebrow">Error</p>
      <h1 className="mt-3 font-serif text-5xl tracking-tight">Something went wrong</h1>
      <p className="mt-4 max-w-xl text-muted">This page could not be displayed. You can try again.</p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-medium text-accent-foreground"
      >
        Try again
      </button>
    </div>
  );
}
