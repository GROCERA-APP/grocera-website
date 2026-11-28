"use client";

import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";
import { milesAwaySection } from "../data/about-data";

export function MilesAwaySection() {
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto w-full max-w-[1072px] px-4">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
          <FadeIn direction="left" className="md:col-span-6">
            <h2 className="whitespace-pre-line font-sans text-[28px] font-semibold leading-[1.15] tracking-[-0.04em] text-neutral-900 sm:text-[32px]">
              {milesAwaySection.heading}
            </h2>
            <div className="mt-5 space-y-4">
              {milesAwaySection.paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className="text-[15px] font-normal leading-relaxed text-neutral-600"
                >
                  {text}
                </p>
              ))}
            </div>
          </FadeIn>

          <FadeIn direction="right" className="md:col-span-6">
            <div className="overflow-hidden bg-neutral-200">
              <Image
                src={milesAwaySection.image}
                alt={milesAwaySection.imageAlt}
                width={453}
                height={382}
                unoptimized
                className="h-auto w-full object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
