import { ProjectBrowser } from "@/components/projects/ProjectBrowser";
import { EmptyNote } from "@/components/ui/empty-note";
import { Section } from "@/components/ui/section";
import { getProjects } from "@/lib/content";

export function Projects({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const projects = getProjects();
  if (projects.length === 0 && heading === "h2") return null;

  return (
    <Section id="projects" eyebrow="Work" title="Projects" heading={heading}>
      {projects.length === 0 ? (
        <EmptyNote>Projects have not been published.</EmptyNote>
      ) : (
        <ProjectBrowser projects={projects} heading={heading === "h1" ? "h2" : "h3"} />
      )}
    </Section>
  );
}
