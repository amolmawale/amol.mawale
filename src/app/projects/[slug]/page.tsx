import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { TagList } from "@/components/ui/tags";
import { getProject, getProjects, nonEmpty, projectLinks } from "@/lib/content";
import { formatDisplayDate } from "@/lib/format";
import { createPageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  const projects = getProjects();
  if (projects.length === 0) return [{ slug: "__placeholder__" }];
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  if (slug === "__placeholder__") {
    return { title: "Project", robots: { index: false, follow: false } };
  }
  const project = getProject(slug);
  if (!project) return { title: "Project" };

  const links = projectLinks(project);
  return createPageMetadata({
    title: project.name,
    description: project.summary || project.description || project.name,
    path: `/projects/${project.slug}`,
    image: links.thumbnail || undefined,
  });
}

function DetailBlock({ title, body }: { title: string; body: string }) {
  if (!body.trim()) return null;
  return (
    <section className="mt-8">
      <h2 className="text-lg font-medium">{title}</h2>
      <p className="mt-3 max-w-3xl leading-7 text-muted">{body}</p>
    </section>
  );
}

function DetailItems({ title, items }: { title: string; items: string[] }) {
  const values = nonEmpty(items);
  if (values.length === 0) return null;
  return (
    <section className="mt-8">
      <h2 className="text-lg font-medium">{title}</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
        {values.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

async function ProjectDetails(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  if (slug === "__placeholder__") notFound();
  const project = getProject(slug);
  if (!project) notFound();

  const links = projectLinks(project);
  const completed = formatDisplayDate(project.completedOn);
  const description =
    project.description.trim() && project.description.trim() !== project.summary.trim()
      ? project.description
      : "";

  return (
    <article className="border-t border-border py-16 md:py-24">
      <Container className="max-w-3xl">
        <p>
          <Link href="/projects" className="inline-flex min-h-11 items-center text-sm text-muted hover:text-foreground">
            All projects
          </Link>
        </p>
        <p className="eyebrow mt-6">
          {[project.category, project.status, completed].filter(Boolean).join(" · ")}
        </p>
        <h1 className="mt-3 font-serif text-4xl tracking-tight text-balance sm:text-6xl">{project.name}</h1>
        {project.summary ? <p className="mt-5 text-lg text-pretty text-muted">{project.summary}</p> : null}
        {links.thumbnail ? (
          <div className="relative mt-8 aspect-[16/9] overflow-hidden border border-border">
            {links.thumbnail.endsWith(".svg") ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={links.thumbnail} alt="" className="h-full w-full object-cover" />
            ) : (
              <Image src={links.thumbnail} alt="" fill sizes="48rem" className="object-cover" />
            )}
          </div>
        ) : null}
        <DetailBlock title="Overview" body={description} />
        <DetailBlock title="Contribution" body={project.contribution} />
        <DetailItems title="Features" items={project.features} />
        <DetailItems title="Challenges" items={project.challenges} />
        <DetailItems title="Solutions" items={project.solutions} />
        <div className="mt-8">
          <TagList items={project.technologies} />
        </div>
        <div className="mt-8 flex flex-wrap gap-5 text-sm">
          {links.demo ? (
            <a href={links.demo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center">
              Live demo
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
          {links.github ? (
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center">
              Source code
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
        </div>
      </Container>
    </article>
  );
}

export default function ProjectPage(props: PageProps<"/projects/[slug]">) {
  return (
    <div className="pt-16">
      <Suspense fallback={<p className="px-5 py-24 text-muted">Loading project…</p>}>
        <ProjectDetails {...props} />
      </Suspense>
    </div>
  );
}
