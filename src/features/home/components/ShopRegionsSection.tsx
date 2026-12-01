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
import { shopRegionsData } from "../data/home-data";

export function ShopRegionsSection() {
  return (
    <section id="shop-regions" className="pt-8 pb-16 sm:pt-10 sm:pb-20">
      <div className="mx-auto w-full max-w-[1072px] px-4">
        <FadeIn>
          <h2 className="mx-auto max-w-2xl whitespace-pre-line text-center font-sans text-3xl font-normal leading-none tracking-[-0.07em] text-neutral-400 sm:text-4xl lg:text-[48px]">
            {shopRegionsData.heading}
          </h2>
        </FadeIn>

        <StaggerChildren className="mt-12 grid grid-cols-1 gap-6 opacity-100 md:grid-cols-2">
          {shopRegionsData.cards.map((card) => (
            <StaggerItem key={card.id} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden border border-neutral-200 bg-white md:h-auto lg:h-[572px]">
                <div className="relative h-[200px] w-full shrink-0 overflow-hidden bg-neutral-100 sm:h-[320px]">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-center px-6 py-6 sm:px-14 sm:py-10">
                  <h3 className="font-sans text-xl font-normal leading-tight tracking-[-0.04em] text-neutral-900 sm:text-[32px]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[13px] font-normal leading-relaxed text-neutral-600 sm:mt-3 sm:text-[15px]">
                    {card.description}
                  </p>
                  <div className="mt-5">
                    <Link
                      href={card.ctaHref}
                      aria-label={`${card.ctaLabel} — ${card.title}`}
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
              </article>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
