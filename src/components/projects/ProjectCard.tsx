import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { TagList } from "@/components/ui/tags";
import { projectLinks } from "@/lib/content";
import type { ProjectRecord } from "@/types/content";

export function ProjectCard({
  project,
  heading = "h3",
}: {
  project: ProjectRecord;
  heading?: "h2" | "h3";
}) {
  const Title = heading;
  const links = projectLinks(project);

  return (
    <article className="project-card flex h-full flex-col border border-border bg-surface">
      <Link href={`/projects/${project.slug}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-elevated">
          {links.thumbnail ? (
            links.thumbnail.endsWith(".svg") ? (
              // SVG covers stay unoptimized; next/image would require a global SVG exception.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={links.thumbnail} alt="" className="h-full w-full object-cover" />
            ) : (
              <Image
                src={links.thumbnail}
                alt=""
                fill
                sizes="(min-width: 1024px) 32rem, 100vw"
                className="object-cover"
              />
            )
          ) : (
            <div className="flex h-full items-end p-5">
              <p className="font-serif text-5xl text-muted">{project.name.slice(0, 1)}</p>
            </div>
          )}
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <Title className="text-xl font-medium">
            <Link href={`/projects/${project.slug}`} className="hover:text-accent">
              {project.name}
            </Link>
          </Title>
          {project.category ? <p className="text-xs tracking-wide text-muted uppercase">{project.category}</p> : null}
        </div>
        {project.summary ? <p className="mt-3 text-sm leading-6 text-muted">{project.summary}</p> : null}
        <div className="mt-4">
          <TagList items={project.technologies} />
        </div>
        <div className="mt-5 flex flex-wrap gap-4 text-sm">
          <Link href={`/projects/${project.slug}`} className="inline-flex min-h-11 items-center gap-1">
            Details
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
          {links.demo ? (
            <a href={links.demo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center">
              Live demo
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
          {links.github ? (
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center">
              Source
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
