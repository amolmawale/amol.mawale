"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { getProjectCategories } from "@/lib/content";
import { cn } from "@/lib/utils";
import type { ProjectRecord } from "@/types/content";

export function ProjectBrowser({
  projects,
  heading = "h3",
}: {
  projects: ProjectRecord[];
  heading?: "h2" | "h3";
}) {
  const categories = useMemo(() => getProjectCategories(projects), [projects]);
  const [category, setCategory] = useState("All");
  const visible =
    category === "All" ? projects : projects.filter((project) => project.category === category);

  return (
    <div>
      {categories.length > 1 ? (
        <div role="group" aria-label="Project categories" className="mb-8 flex flex-wrap gap-2">
          {["All", ...categories].map((item) => {
            const selected = category === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={selected}
                className={cn(
                  "min-h-11 rounded-full border border-border px-4 text-sm",
                  selected ? "bg-foreground text-background" : "bg-surface text-muted",
                )}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            );
          })}
        </div>
      ) : null}
      <ul className="grid gap-5 md:grid-cols-2">
        {visible.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} heading={heading} />
          </li>
        ))}
      </ul>
    </div>
  );
}
