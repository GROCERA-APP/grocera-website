"use client";

import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";
import { FloatingPills } from "@/components/ui/FloatingPills";
import { CATEGORY_ICONS } from "@/features/home/components/CategoryIcons";
import { vendorGetStartedData } from "../data/vendor-data";
import {
  StepAccordion,
  StepAccordionItem,
} from "@/components/ui/StepAccordion";

const items: StepAccordionItem[] = vendorGetStartedData.steps.map((step) => ({
  id: step.id,
  number: step.number,
  title: step.title,
  description: step.description,
  pastelBg: step.pastelBg,
  content: (
    <Image
      src={step.image}
      alt={step.imageAlt}
      width={550}
      height={340}
      unoptimized
      className="h-auto max-h-full w-auto max-w-full object-contain"
    />
  ),
}));

export function VendorHowItWorks() {
  return (
    <section id="get-started" className="pt-8 sm:pt-12">
      <div className="mx-auto w-full max-w-[1072px] px-4">
        <FadeIn>
          <h2 className="mx-auto max-w-2xl whitespace-pre-line text-center font-sans text-3xl font-normal leading-none tracking-[-0.07em] text-neutral-400 sm:text-4xl lg:text-[48px]">
            {vendorGetStartedData.heading}
          </h2>
        </FadeIn>

        {/* Cards straddle the #F9F9F9 -> #1B5546 seam */}
        <FadeIn delay={0.1} className="relative z-10 mt-12">
          <StepAccordion items={items} />
        </FadeIn>
      </div>

      <FloatingPills
        pills={vendorGetStartedData.floatingCategories}
        icons={CATEGORY_ICONS}
      />
    </section>
  );
}
