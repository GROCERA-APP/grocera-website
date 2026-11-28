"use client";

import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/motion/StaggerChildren";
import { TornEdgeDivider } from "@/features/home/components/HeroBackdropSvg";
import { goodFoodSection } from "../data/about-data";

export function GoodFoodSection() {
  return (
    <section className="my-8 sm:my-12">
      <TornEdgeDivider edge="top" className="-mb-px" />

      <div className="bg-brand-primary py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1072px] px-4">
          <FadeIn>
            <h2 className="mx-auto max-w-2xl whitespace-pre-line text-center font-sans text-3xl font-normal leading-none tracking-[-0.06em] text-white/60 sm:text-4xl lg:text-[46px]">
              {goodFoodSection.heading}
            </h2>
          </FadeIn>

          <StaggerChildren className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {goodFoodSection.cards.map((card) => (
              <StaggerItem key={card.id} className="h-full">
                <article className="group flex h-full flex-col border border-white/15 bg-black/15 p-3">
                  <div className="relative h-[240px] w-full shrink-0 overflow-hidden bg-brand-dark/30 sm:h-[260px]">
                    <Image
                      src={card.image}
                      alt={card.imageAlt}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col px-2 pt-5 pb-3">
                    <h3 className="font-sans text-lg font-medium tracking-tight text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-[13px]">
                      {card.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </div>

      <TornEdgeDivider edge="bottom" className="-mt-px" />
    </section>
  );
}
