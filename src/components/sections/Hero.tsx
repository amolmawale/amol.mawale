"use client";

import { MapPin } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { AmbientScene } from "@/components/graphics/AmbientScene";
import { FloatingRing } from "@/components/graphics/FloatingRing";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Magnetic } from "@/components/ui/magnetic";
import { Portrait } from "@/components/ui/portrait";
import { TextReveal } from "@/components/ui/text-reveal";
import { profile } from "@/data/profile";
import { isPublicPath } from "@/lib/links";
import { getSocialLinks } from "@/lib/socials";

export function Hero({ hasProjects = false }: { hasProjects?: boolean }) {
  const reduce = useReducedMotion();
  const resume = isPublicPath(profile.resume) ? profile.resume : "";
  const socials = getSocialLinks();

  return (
    <section className="relative overflow-hidden">
      <AmbientScene />
      <Container className="relative z-[3] grid gap-8 pt-24 pb-12 sm:gap-10 sm:pt-28 sm:pb-16 lg:min-h-[100svh] lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-center lg:gap-14 lg:pt-32 lg:pb-24">
        <div className="order-2 min-w-0 lg:order-1">
          <motion.p
            className="eyebrow"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {profile.role}
          </motion.p>
          <h1 className="mt-4 font-serif text-[clamp(2.6rem,11vw,7rem)] leading-[0.92] tracking-[-0.04em] text-balance sm:mt-5">
            <TextReveal text={profile.givenName} as="span" className="w-full" />
            <TextReveal text={profile.familyName} as="span" className="mt-1 w-full" delay={0.12} />
          </h1>
          <motion.p
            className="mt-5 max-w-xl font-serif text-xl text-pretty text-foreground/90 italic sm:mt-7 sm:text-2xl md:text-3xl"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
          >
            {profile.tagline}
          </motion.p>
          <motion.p
            className="mt-4 max-w-xl text-sm text-pretty text-muted sm:text-base md:text-lg"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.36 }}
          >
            {profile.introduction}
          </motion.p>
          <motion.div
            className="mt-7 flex w-full flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.44 }}
          >
            <Magnetic className="w-full sm:w-auto">
              <Button asChild className="w-full sm:w-auto">
                <Link href="/contact">Contact Me</Link>
              </Button>
            </Magnetic>
            <Magnetic className="w-full sm:w-auto">
              <Button asChild variant="secondary" className="w-full sm:w-auto">
                <Link href="/about">About</Link>
              </Button>
            </Magnetic>
            {hasProjects ? (
              <Magnetic className="w-full sm:w-auto">
                <Button asChild variant="secondary" className="w-full sm:w-auto">
                  <Link href="/projects">View Projects</Link>
                </Button>
              </Magnetic>
            ) : null}
            {resume ? (
              <Magnetic className="w-full sm:w-auto">
                <Button asChild variant="secondary" className="w-full sm:w-auto">
                  <a href={resume} download>
                    Download Resume
                  </a>
                </Button>
              </Magnetic>
            ) : null}
          </motion.div>
          <motion.div
            className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm sm:mt-8 sm:gap-x-5 sm:gap-y-3"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.55 }}
          >
            <p className="inline-flex min-h-11 items-center gap-2 text-muted">
              <MapPin aria-hidden="true" className="size-4 shrink-0" />
              {profile.location.label}
            </p>
            {socials.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="me noopener noreferrer"
                className="inline-flex min-h-11 items-center text-foreground hover:text-accent"
              >
                {item.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="relative order-1 w-full max-w-52 justify-self-center sm:max-w-64 lg:order-2 lg:max-w-none lg:justify-self-end"
          initial={reduce ? false : { opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <FloatingRing className="absolute inset-0 hidden md:block" />
          <div className="relative z-[1] portrait-glow">
            <Portrait priority />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
