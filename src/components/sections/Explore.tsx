"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Magnetic } from "@/components/ui/magnetic";
import type { NavItem } from "@/types/content";

const copy: Record<string, string> = {
  about: "Profile, education, and professional summary.",
  education: "B.E. and Diploma from Badnera, Amravati.",
  experience: "Four Pillars, 99 Ideas SaaS, and JetaTech.",
  skills: "JavaScript, Node.js, NestJS, React, and databases.",
  projects: "CET Cell admissions, ARA verification, and visitor platform.",
  blogs: "Writing published through MDX.",
  contact: "Email, phone, LinkedIn, and GitHub.",
  credentials: "Employee of the Month and other records.",
};

export function Explore({ items }: { items: NavItem[] }) {
  const reduce = useReducedMotion();
  const destinations = items.filter((item) => item.id !== "home");

  return (
    <section className="relative border-t border-border py-14 sm:py-20 md:py-28" aria-labelledby="explore-title">
      <Container className="min-w-0">
        <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="eyebrow">Navigate</p>
            <h2 id="explore-title" className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl md:text-5xl">
              Explore the site
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted sm:text-base">
            Dedicated pages for each section. Content appears as soon as you publish verified details.
          </p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {destinations.map((item, index) => (
            <li key={item.id}>
              <Magnetic strength={10} className="block h-full w-full">
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.55, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full"
                >
                  <Link
                    href={item.href}
                    className="group explore-card relative flex h-full flex-col justify-between overflow-hidden border border-border bg-surface/80 p-5 backdrop-blur-sm sm:p-6"
                  >
                    <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <div className="absolute -right-10 -bottom-10 size-40 rounded-full bg-accent/15 blur-2xl" />
                    </div>
                    <div className="relative">
                      <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-4 font-serif text-3xl tracking-tight">{item.label}</h3>
                      <p className="mt-3 text-sm leading-6 text-muted">{copy[item.id] ?? "Open page"}</p>
                    </div>
                    <span className="relative mt-8 inline-flex min-h-11 items-center gap-2 text-sm text-accent">
                      Open
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </motion.div>
              </Magnetic>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
