import { ContactForm } from "@/components/sections/ContactForm";
import { Section } from "@/components/ui/section";
import { profile } from "@/data/profile";
import { getContactEndpoint } from "@/lib/site";
import { getSocialLinks } from "@/lib/socials";

export function Contact({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const endpoint = getContactEndpoint();
  const socials = getSocialLinks();

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Contact"
      heading={heading}
      intro="Send a note by email. The form checks your details before it continues."
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.1fr)]">
        <div className="space-y-4 text-sm">
          <p>
            <a className="inline-flex min-h-11 items-center text-base hover:text-accent" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </p>
          {profile.phone && profile.phoneHref ? (
            <p>
              <a className="inline-flex min-h-11 items-center text-base hover:text-accent" href={profile.phoneHref}>
                {profile.phone}
              </a>
            </p>
          ) : null}
          <p className="text-muted">{profile.location.label}</p>
          <ul className="space-y-1">
            {socials.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex min-h-11 items-center hover:text-accent"
                >
                  {item.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <noscript>
            <p className="text-muted">
              This form uses JavaScript for validation. Email {profile.email} directly if scripting is unavailable.
            </p>
          </noscript>
        </div>
        <ContactForm endpoint={endpoint} />
      </div>
    </Section>
  );
}
