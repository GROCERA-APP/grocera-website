"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/motion/FadeIn";
import { riderRequirements, riderSteps } from "../data/rider-data";

export function RequirementsSection() {
  return (
    <section className="bg-brand-light/50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* How it works */}
          <div>
            <SectionHeading
              subtitle="Getting Started"
              title="How to become a rider"
              align="left"
            />
            <div className="mt-8 space-y-6">
              {riderSteps.map((step, i) => (
                <FadeIn key={step.number} delay={i * 0.1}>
                  <div className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary text-sm font-bold text-white">
                      {step.number}
                    </div>
                    <div>
                      <h3 className="font-semibold text-neutral-900">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm text-neutral-600">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* Requirements */}
          <div>
            <SectionHeading
              subtitle="Requirements"
              title="What you need"
              align="left"
            />
            <FadeIn delay={0.2}>
              <ul className="mt-8 space-y-4">
                {riderRequirements.map((req) => (
                  <li key={req} className="flex items-center gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-primary/10">
                      <svg
                        className="h-3.5 w-3.5 text-brand-primary"
                        viewBox="0 0 14 14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M2 7l3.5 3.5L12 4" />
                      </svg>
                    </div>
                    <span className="text-sm text-neutral-700">{req}</span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
