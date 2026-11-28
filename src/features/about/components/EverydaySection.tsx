"use client";

import { FadeIn } from "@/components/motion/FadeIn";
import { everydaySection } from "../data/about-data";

export function EverydaySection() {
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto w-full max-w-[1072px] px-4">
        <div className="grid items-start gap-8 md:grid-cols-12 md:gap-12">
          <FadeIn direction="left" className="md:col-span-5">
            <h2 className="whitespace-pre-line font-sans text-[28px] font-semibold leading-[1.15] tracking-[-0.04em] text-neutral-900 sm:text-[32px]">
              {everydaySection.heading}
            </h2>
          </FadeIn>

          <FadeIn direction="right" className="space-y-4 md:col-span-7">
            {everydaySection.paragraphs.map((text, idx) => (
              <p
                key={idx}
                className="text-[15px] font-normal leading-relaxed text-neutral-600"
              >
                {text}
              </p>
            ))}
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
