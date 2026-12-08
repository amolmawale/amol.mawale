import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { profile } from "@/data/profile";
import { getSocialLinks } from "@/lib/socials";
import type { NavItem } from "@/types/content";

export function Footer({ items, year }: { items: NavItem[]; year: number }) {
  const socials = getSocialLinks();

  return (
    <footer className="relative overflow-hidden border-t border-border">
      <div className="footer-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className="relative py-16">
        <p aria-hidden="true" className="watermark font-serif text-[clamp(3.2rem,12vw,7.5rem)] leading-none tracking-tight">
          {profile.givenName} {profile.familyName}
        </p>
        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-medium">{profile.name}</p>
            <p className="mt-1 text-muted">{profile.role}</p>
            <p className="mt-1 text-muted">{profile.location.label}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
              {items.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className="text-sm text-muted hover:text-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="space-y-2 text-sm">
            {socials.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="text-muted hover:text-foreground"
                >
                  {item.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${profile.email}`} className="text-muted hover:text-foreground">
                {profile.email}
              </a>
            </li>
            {profile.phone && profile.phoneHref ? (
              <li>
                <a href={profile.phoneHref} className="text-muted hover:text-foreground">
                  {profile.phone}
                </a>
              </li>
            ) : null}
          </ul>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <p>
            © {year} {profile.name}
          </p>
          <Link href="/" className="inline-flex min-h-11 items-center gap-2 self-start hover:text-foreground sm:self-auto">
            Back to top
            <ArrowUp aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </Container>
    </footer>
  );
}
