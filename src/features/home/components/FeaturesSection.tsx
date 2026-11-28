"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/motion/StaggerChildren";
import { features } from "../data/home-data";

export function FeaturesSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto w-full max-w-[1072px] px-4">
        <SectionHeading
          subtitle="Why Grocera"
          title="Why choose us?"
          description="We're on a mission to make grocery shopping effortless and accessible to everyone."
        />
        <StaggerChildren className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <StaggerItem key={feature.title}>
              <Card hover className="h-full">
                <h3 className="text-lg font-semibold text-neutral-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {feature.description}
                </p>
              </Card>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
