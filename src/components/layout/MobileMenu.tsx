"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import type { NavItem } from "@/types/content";

type MobileMenuProps = {
  items: NavItem[];
  open: boolean;
  activeId: string;
  onClose: () => void;
};

export function MobileMenu({ items, open, activeId, onClose }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="mobile-menu"
      aria-labelledby="mobile-menu-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex h-full min-h-0 flex-col px-5 py-5 sm:px-6">
        <div className="flex shrink-0 items-center justify-between gap-3">
          <h2 id="mobile-menu-title" className="font-serif text-2xl">
            Menu
          </h2>
          <button
            type="button"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border"
            onClick={onClose}
          >
            <span className="sr-only">Close menu</span>
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>
        <nav className="mt-6 min-h-0 flex-1 overflow-y-auto overscroll-contain" aria-label="Mobile">
          <ul className="flex flex-col pb-4">
            {items.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  aria-current={activeId === item.id ? "page" : undefined}
                  className="flex min-h-12 items-center border-b border-border text-base sm:text-lg"
                  onClick={onClose}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="shrink-0 border-t border-border pt-5">
          <ThemeToggle />
        </div>
      </div>
    </dialog>
  );
}
