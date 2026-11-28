"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/motion/FadeIn";
import { howItWorksSteps } from "../data/home-data";

export function HowItWorksSection() {
  return (
    <section className="bg-brand-light/50 py-16 sm:py-20">
      <div className="mx-auto w-full max-w-[1072px] px-4">
        <SectionHeading
          subtitle="How it works"
          title="Getting started is easy"
          description="Three simple steps to get fresh groceries delivered to your door."
        />
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {howItWorksSteps.map((step, i) => (
            <FadeIn key={step.number} delay={i * 0.15}>
              <div className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-primary text-xl font-bold text-white">
                  {step.number}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-neutral-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {step.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
