import { AmbientScene } from "@/components/graphics/AmbientScene";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  heading?: "h1" | "h2";
  intro?: string;
  children: React.ReactNode;
  className?: string;
};

export function Section({
  id,
  eyebrow,
  title,
  heading = "h2",
  intro,
  children,
  className,
}: SectionProps) {
  const Title = heading;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("relative scroll-mt-24 overflow-hidden py-14 sm:py-20 md:py-28", className)}
    >
      {heading === "h1" ? (
        <div className="pointer-events-none absolute inset-0 opacity-70" aria-hidden="true">
          <AmbientScene />
        </div>
      ) : null}
      <Container className="relative z-[1] min-w-0">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <Title
            id={`${id}-title`}
            className="mt-3 max-w-3xl font-serif text-3xl tracking-tight text-balance sm:text-4xl md:text-5xl"
          >
            {title}
          </Title>
          {intro ? <p className="mt-4 max-w-2xl text-base text-pretty text-muted sm:text-lg">{intro}</p> : null}
        </Reveal>
        <Reveal delay={0.08}>
          <div className="mt-10">{children}</div>
        </Reveal>
      </Container>
    </section>
  );
}
