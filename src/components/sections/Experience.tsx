import { EmptyNote } from "@/components/ui/empty-note";
import { Section } from "@/components/ui/section";
import { TagList } from "@/components/ui/tags";
import { experienceRange, getExperience, nonEmpty } from "@/lib/content";

function DetailList({
  title,
  items,
  heading,
}: {
  title: string;
  items: string[];
  heading: "h3" | "h4";
}) {
  const values = nonEmpty(items);
  if (values.length === 0) return null;
  const Title = heading;

  return (
    <div className="mt-5">
      <Title className="text-sm font-medium">{title}</Title>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
        {values.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export function Experience({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const records = getExperience();
  if (records.length === 0 && heading === "h2") return null;

  return (
    <Section id="experience" eyebrow="Experience" title="Experience" heading={heading}>
      {records.length === 0 ? (
        <EmptyNote>Professional experience has not been published.</EmptyNote>
      ) : (
        <ol className="max-w-3xl space-y-8">
          {records.map((item) => {
            const range = experienceRange(item);
            const Title = heading === "h1" ? "h2" : "h3";
            const detailHeading = heading === "h1" ? "h3" : "h4";
            return (
              <li key={`${item.company}-${item.title}-${item.startDate}`} className="border border-border bg-surface p-4 sm:p-6 md:p-8">
                <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-3">
                  <Title className="text-lg font-medium sm:text-xl">{item.title}</Title>
                  {range ? <p className="text-sm text-muted">{range}</p> : null}
                </div>
                <p className="mt-2">
                  {item.company}
                  {item.employmentType ? <span className="text-muted"> · {item.employmentType}</span> : null}
                </p>
                {item.location ? <p className="text-sm text-muted">{item.location}</p> : null}
                <DetailList title="Responsibilities" items={item.responsibilities} heading={detailHeading} />
                <DetailList title="Contributions" items={item.contributions} heading={detailHeading} />
                <DetailList title="Achievements" items={item.achievements} heading={detailHeading} />
                <DetailList title="Impact" items={item.impact} heading={detailHeading} />
                <div className="mt-5">
                  <TagList items={item.technologies} />
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </Section>
  );
}
