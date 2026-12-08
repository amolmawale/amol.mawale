import { EmptyNote } from "@/components/ui/empty-note";
import { Section } from "@/components/ui/section";
import { getSkillGroups, skillHref } from "@/lib/content";

export function Skills({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const groups = getSkillGroups();
  if (groups.length === 0 && heading === "h2") return null;

  return (
    <Section id="skills" eyebrow="Skills" title="Technical skills" heading={heading}>
      {groups.length === 0 ? (
        <EmptyNote>Technical skills have not been published.</EmptyNote>
      ) : (
        <div className="grid gap-10">
          {groups.map((group) => {
            const Title = heading === "h1" ? "h2" : "h3";
            return (
            <section key={group.id} aria-labelledby={`${group.id}-label`}>
              <Title id={`${group.id}-label`} className="text-lg font-medium">
                {group.label}
              </Title>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const href = skillHref(skill);
                  const className =
                    "inline-flex min-h-10 items-center rounded-full border border-border bg-surface px-4 text-sm";
                  return (
                    <li key={skill.name}>
                      {href ? (
                        <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
                          {skill.name}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        <span className={className}>{skill.name}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
            );
          })}
        </div>
      )}
    </Section>
  );
}
