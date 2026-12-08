"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useLayoutEffect, useState } from "react";
import { themeModes, type ThemeMode } from "@/lib/theme";
import { cn } from "@/lib/utils";

const icons = {
  light: Sun,
  dark: Moon,
  system: Monitor,
} as const;

function readMode(): ThemeMode {
  const stored = window.localStorage.getItem("theme");
  return stored === "light" || stored === "dark" || stored === "system" ? stored : "dark";
}

function applyMode(mode: ThemeMode) {
  const resolved =
    mode === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      : mode;
  document.documentElement.setAttribute("data-theme", resolved);
  document.documentElement.style.colorScheme = resolved;
  window.localStorage.setItem("theme", mode);
  window.dispatchEvent(new Event("theme-change"));
}

export function ThemeToggle() {
  const [mode, setMode] = useState<ThemeMode>("dark");

  useLayoutEffect(() => {
    const sync = () => setMode(readMode());
    sync();
    applyMode(readMode());
    window.addEventListener("theme-change", sync);
    return () => window.removeEventListener("theme-change", sync);
  }, []);

  useLayoutEffect(() => {
    if (mode !== "system") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyMode("system");
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [mode]);

  return (
    <div
      role="group"
      aria-label="Color theme"
      className="flex rounded-full border border-border bg-surface p-1"
    >
      {themeModes.map((item) => {
        const Icon = icons[item];
        const selected = mode === item;
        return (
          <button
            key={item}
            type="button"
            aria-pressed={selected}
            aria-label={`${item} theme`}
            className={cn(
              "inline-flex size-11 items-center justify-center rounded-full text-muted capitalize",
              selected && "bg-elevated text-foreground",
            )}
            onClick={() => {
              setMode(item);
              applyMode(item);
            }}
          >
            <Icon aria-hidden="true" className="size-4" />
          </button>
        );
      })}
    </div>
  );
}
