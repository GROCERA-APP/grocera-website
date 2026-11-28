"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { missionVision } from "../data/about-data";

export function MissionSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2">
          <FadeIn direction="left">
            <div className="rounded-2xl border border-brand-primary/10 bg-brand-light/30 p-8">
              <h2 className="text-2xl font-bold text-brand-primary">
                {missionVision.mission.title}
              </h2>
              <p className="mt-4 leading-relaxed text-neutral-600">
                {missionVision.mission.description}
              </p>
            </div>
          </FadeIn>
          <FadeIn direction="right">
            <div className="rounded-2xl border border-brand-primary/10 bg-brand-light/30 p-8">
              <h2 className="text-2xl font-bold text-brand-primary">
                {missionVision.vision.title}
              </h2>
              <p className="mt-4 leading-relaxed text-neutral-600">
                {missionVision.vision.description}
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
