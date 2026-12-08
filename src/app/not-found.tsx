import Link from "next/link";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <div className="pt-16">
      <section className="py-24">
        <Container>
          <p className="eyebrow">404</p>
          <h1 className="mt-3 font-serif text-5xl tracking-tight">Page not found</h1>
          <p className="mt-4 max-w-xl text-muted">That page is not part of this site.</p>
          <p className="mt-8">
            <Link href="/" className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-medium text-accent-foreground">
              Back home
            </Link>
          </p>
        </Container>
      </section>
    </div>
  );
}
