"use client";

import { Menu } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types/content";

function routeId(pathname: string) {
  if (pathname === "/") return "home";
  if (pathname.startsWith("/blogs")) return "blogs";
  if (pathname.startsWith("/projects")) return "projects";
  if (pathname === "/about") return "about";
  if (pathname === "/education") return "education";
  if (pathname === "/experience") return "experience";
  if (pathname === "/skills") return "skills";
  if (pathname === "/contact") return "contact";
  if (pathname === "/credentials") return "credentials";
  return "";
}

export function Navbar({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const open = menuPath === pathname;
  const current = routeId(pathname);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:gap-4 sm:px-8">
        <Link href="/" className="flex min-h-11 min-w-0 items-center gap-2.5 sm:gap-3">
          <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface font-serif text-sm shadow-[0_0_24px_color-mix(in_oklab,var(--accent)_22%,transparent)]">
            {profile.initials}
          </span>
          <span className="truncate text-sm font-medium">{profile.name}</span>
        </Link>

        <nav className="hidden xl:block" aria-label="Primary">
          <ul className="flex items-center gap-0.5">
            {items.map((item) => {
              const active = current === item.id;
              return (
                <li key={item.id} className="relative">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-11 items-center px-2.5 text-sm text-muted hover:text-foreground",
                      active && "text-foreground",
                    )}
                  >
                    {item.label}
                  </Link>
                  {active ? (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-2 -bottom-px h-px bg-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-border xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setMenuPath(pathname)}
          >
            <span className="sr-only">Open menu</span>
            <Menu aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
      <div id="mobile-navigation">
        <MobileMenu items={items} open={open} activeId={current} onClose={() => setMenuPath(null)} />
      </div>
    </header>
  );
}
