import { profile } from "@/data/profile";
import { getEducation } from "@/lib/content";
import { Section } from "@/components/ui/section";

export function About({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const paragraphs = profile.about.filter((paragraph) => paragraph.trim());
  const details = profile.details.filter((item) => item.label.trim() && item.text.trim());
  const studies = getEducation();

  return (
    <Section id="about" eyebrow="Profile" title="About" heading={heading}>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)] lg:gap-16">
        <div className="max-w-2xl space-y-5 text-base leading-8 text-pretty sm:text-lg">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {details.length > 0 ? (
            <dl className="space-y-5 border-t border-border pt-6">
              {details.map((item) => (
                <div key={item.label}>
                  <dt className="eyebrow">{item.label}</dt>
                  <dd className="mt-2 text-base leading-7">{item.text}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
        <dl className="h-fit space-y-5 border border-border bg-surface p-6">
          <div>
            <dt className="eyebrow">Role</dt>
            <dd className="mt-2">{profile.role}</dd>
          </div>
          <div>
            <dt className="eyebrow">Status</dt>
            <dd className="mt-2">{profile.status}</dd>
          </div>
          <div>
            <dt className="eyebrow">Location</dt>
            <dd className="mt-2">{profile.location.label}</dd>
          </div>
          {studies.map((item) => (
            <div key={`${item.institution}-${item.year}`}>
              <dt className="eyebrow">Education</dt>
              <dd className="mt-2">
                {item.degree}
                {item.specialization ? `, ${item.specialization}` : ""}
                <span className="mt-1 block text-muted">{item.institution}</span>
                {item.location ? <span className="mt-1 block text-muted">{item.location}</span> : null}
                {item.year ? <span className="mt-1 block text-muted">Graduated {item.year}</span> : null}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
