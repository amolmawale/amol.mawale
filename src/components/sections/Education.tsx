import { EmptyNote } from "@/components/ui/empty-note";
import { Section } from "@/components/ui/section";
import { getEducation } from "@/lib/content";

export function Education({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const records = getEducation();
  if (records.length === 0 && heading === "h2") return null;

  return (
    <Section id="education" eyebrow="Education" title="Education" heading={heading}>
      {records.length === 0 ? (
        <EmptyNote>Education details have not been published.</EmptyNote>
      ) : (
        <ol className="max-w-3xl border-l border-border">
          {records.map((item) => {
            const Degree = heading === "h1" ? "h2" : "h3";
            return (
            <li key={`${item.institution}-${item.year}`} className="relative pb-10 pl-8 last:pb-0">
              <span className="absolute top-2 -left-[5px] size-2.5 rounded-full bg-accent" aria-hidden="true" />
              {item.year ? <p className="font-serif text-3xl">{item.year}</p> : null}
              <Degree className="mt-2 text-xl font-medium">{item.degree}</Degree>
              {item.specialization ? <p className="mt-1 text-muted">{item.specialization}</p> : null}
              <p className="mt-4">{item.institution}</p>
              {item.location ? <p className="text-muted">{item.location}</p> : null}
            </li>
            );
          })}
        </ol>
      )}
    </Section>
  );
}
