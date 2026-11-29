"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { FloatingPills } from "@/components/ui/FloatingPills";
import { MockupImage } from "@/components/ui/MockupImage";
import {
  StepAccordion,
  type StepAccordionItem,
} from "@/components/ui/StepAccordion";
import { CATEGORY_ICONS } from "@/features/home/components/CategoryIcons";
import { riderGetStartedData } from "../data/rider-data";

// Each step is a transparent phone image positioned inside the pastel area
// (bleed = no padding), so it stays sharp and can be cropped by the edges.
const items: StepAccordionItem[] = riderGetStartedData.steps.map((step) => ({
  id: step.id,
  number: step.number,
  title: step.title,
  description: step.description,
  pastelBg: step.pastelBg,
  bleed: true,
  content: (
    <MockupImage
      src={step.image}
      alt={step.imageAlt}
      width={step.mockup.width}
      top={step.mockup.top}
      bottom={step.mockup.bottom}
    />
  ),
}));

export function RiderHowItWorks() {
  return (
    <section id="get-started" className="pt-8 sm:pt-12">
      <div className="mx-auto w-full max-w-[1072px] px-4">
        <FadeIn>
          <h2 className="mx-auto max-w-2xl whitespace-pre-line text-center font-sans text-3xl font-normal leading-none tracking-[-0.07em] text-neutral-400 sm:text-4xl lg:text-[48px]">
            {riderGetStartedData.heading}
          </h2>
        </FadeIn>

        <FadeIn delay={0.1} className="relative z-10 mt-12">
          <StepAccordion items={items} titleTone="brand" />
        </FadeIn>
      </div>

      <FloatingPills
        pills={riderGetStartedData.floatingCategories}
        icons={CATEGORY_ICONS}
      />
    </section>
  );
}
