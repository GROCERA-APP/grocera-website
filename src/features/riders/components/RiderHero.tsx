"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";
import { riderHero } from "../data/rider-data";

export function RiderHero() {
  return (
    <section className="bg-brand-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-primary">
              For Riders
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
              {riderHero.headline}
            </h1>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="mt-6 text-lg leading-relaxed text-neutral-600">
              {riderHero.description}
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="mt-10">
              <Button size="lg" asChild>
                <Link href={riderHero.cta.href}>{riderHero.cta.label}</Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
