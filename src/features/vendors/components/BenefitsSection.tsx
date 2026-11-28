"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/motion/StaggerChildren";
import { vendorBenefits } from "../data/vendor-data";

export function BenefitsSection() {
  return (
    <section id="benefits" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Benefits"
          title="Why vendors love Grocera"
          description="Everything you need to grow your grocery business online."
        />
        <StaggerChildren className="mt-12 grid gap-6 sm:grid-cols-2">
          {vendorBenefits.map((benefit) => (
            <StaggerItem key={benefit.title}>
              <Card hover className="h-full">
                <h3 className="text-lg font-semibold text-neutral-900">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {benefit.description}
                </p>
              </Card>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
