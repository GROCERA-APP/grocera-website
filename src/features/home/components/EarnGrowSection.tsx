"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/Icon";
import { FadeIn } from "@/components/motion/FadeIn";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/motion/StaggerChildren";
import { earnGrowData } from "../data/home-data";

export function EarnGrowSection() {
  return (
    <section id="earn-grow" className="pt-8 pb-16 sm:pt-10 sm:pb-20">
      <div className="mx-auto w-full max-w-[1072px] px-4">
        <FadeIn>
          <h2 className="mx-auto max-w-2xl whitespace-pre-line text-center font-sans text-3xl font-normal leading-none tracking-[-0.07em] text-neutral-400 sm:text-4xl lg:text-[48px]">
            {earnGrowData.heading}
          </h2>
        </FadeIn>

        <StaggerChildren className="mt-12 grid grid-cols-1 gap-6 opacity-100 md:grid-cols-2">
          {earnGrowData.cards.map((card) => (
            <StaggerItem key={card.id} className="h-full">
              <article className="group flex h-full flex-col gap-3 overflow-hidden rounded-none border border-neutral-200 bg-white p-2.5 md:h-[412px]">
                {/* Text content on top */}
                <div className="flex flex-col justify-center px-6 pt-5 pb-2 sm:px-8 sm:pt-6">
                  <h3 className="font-sans text-xl font-normal leading-tight tracking-[-0.04em] text-neutral-900 sm:text-[32px]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[13px] font-normal leading-relaxed text-neutral-600 sm:mt-3 sm:text-[15px]">
                    {card.description}
                  </p>
                  <div className="mt-5">
                    <Link
                      href={card.ctaHref}
                      className="inline-flex items-center gap-2.5 text-[15px] font-normal text-brand-lime transition-colors hover:text-brand-lime-hover"
                    >
                      {card.ctaLabel}
                      <Icon
                        icon={ArrowRight02Icon}
                        size={18}
                        strokeWidth={1.5}
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </div>

                {/* Image on bottom */}
                <div className="relative w-full flex-1 overflow-hidden bg-neutral-100" style={{ minHeight: 160 }}>
                  <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.02]">
                    <Image
                      src={card.image}
                      alt={card.imageAlt}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className={`object-cover object-top${
                        card.flipImage ? " -scale-x-100" : ""
                      }`}
                    />
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
