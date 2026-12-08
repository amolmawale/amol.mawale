import Image from "next/image";
import { EmptyNote } from "@/components/ui/empty-note";
import { Section } from "@/components/ui/section";
import { credentialHref, getCredentialGroups } from "@/lib/content";
import { formatDisplayDate } from "@/lib/format";
import { isPublicPath } from "@/lib/links";

export function Credentials({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const groups = getCredentialGroups();
  if (groups.length === 0 && heading === "h2") return null;

  return (
    <Section id="credentials" eyebrow="Credentials" title="Credentials" heading={heading}>
      {groups.length === 0 ? (
        <EmptyNote>Certifications and achievements have not been published.</EmptyNote>
      ) : (
        <div className="space-y-12">
          {groups.map((group) => {
            const Title = heading === "h1" ? "h2" : "h3";
            const ItemTitle = heading === "h1" ? "h3" : "h4";
            return (
            <section key={group.id} aria-labelledby={`${group.id}-title`}>
              <Title id={`${group.id}-title`} className="font-serif text-3xl">
                {group.label}
              </Title>
              <ul className="mt-5 grid gap-4 md:grid-cols-2">
                {group.items.map((item) => {
                  const href = credentialHref(item);
                  const image = isPublicPath(item.image) ? item.image : "";
                  const date = formatDisplayDate(item.date);
                  return (
                    <li key={`${item.title}-${item.issuer}`} className="border border-border bg-surface p-5">
                      {image ? (
                        <div className="relative mb-4 aspect-[16/9] overflow-hidden border border-border">
                          <Image src={image} alt={item.title} fill sizes="(min-width: 768px) 24rem, 100vw" className="object-cover" />
                        </div>
                      ) : null}
                      <ItemTitle className="text-lg font-medium">{item.title}</ItemTitle>
                      {item.issuer ? <p className="mt-1 text-sm text-muted">{item.issuer}</p> : null}
                      {date ? <p className="mt-1 text-sm text-muted">{date}</p> : null}
                      {item.description ? <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p> : null}
                      {href ? (
                        <a href={href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center text-sm text-accent">
                          View credential
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : null}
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
