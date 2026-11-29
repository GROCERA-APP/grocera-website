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
import { cn } from "@/lib/cn";

export interface PlaceCard {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  flipImage?: boolean;
}

interface PlaceSectionProps {
  heading: string;
  cards: PlaceCard[];
  className?: string;
}

export function PlaceSection({ heading, cards, className }: PlaceSectionProps) {
  const isTwo = cards.length === 2;

  return (
    <section className={cn("pt-10 pb-16 sm:pt-28 sm:pb-20", className)}>
      <div
        className={cn(
          "mx-auto w-full px-4",
          isTwo ? "max-w-[930px]" : "max-w-[1072px]",
        )}
      >
        <FadeIn>
          <h2 className="mx-auto max-w-2xl whitespace-pre-line text-center font-sans text-3xl font-normal leading-none tracking-[-0.07em] text-neutral-400 sm:text-4xl lg:text-[48px]">
            {heading}
          </h2>
        </FadeIn>

        <StaggerChildren
          className={cn(
            "mt-12 grid grid-cols-1 gap-6 opacity-100",
            isTwo ? "md:grid-cols-2" : "md:grid-cols-3",
          )}
        >
          {cards.map((card) => (
            <StaggerItem key={card.id} className="h-full">
              <article className="group flex h-full flex-col gap-3 overflow-hidden border border-neutral-200 bg-white p-2.5 md:h-[400px]">
                {/* Text content on top */}
                <div className="flex flex-col justify-center px-4 pt-4 pb-1 sm:px-5 sm:pt-5">
                  <h3 className="font-sans text-[22px] font-normal leading-tight tracking-[-0.04em] text-neutral-900 sm:text-[24px]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-[13px] font-normal leading-relaxed text-neutral-600">
                    {card.description}
                  </p>
                  <div className="mt-4">
                    <Link
                      href={card.ctaHref}
                      className="inline-flex items-center gap-2 text-[13px] font-normal text-brand-lime transition-colors hover:text-brand-lime-hover"
                    >
                      {card.ctaLabel}
                      <Icon
                        icon={ArrowRight02Icon}
                        size={16}
                        strokeWidth={1.5}
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </div>

                {/* Image on bottom */}
                <div
                  className="relative w-full flex-1 overflow-hidden bg-neutral-100"
                  style={{ minHeight: 140 }}
                >
                  <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.02]">
                    <Image
                      src={card.image}
                      alt={card.imageAlt}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className={cn(
                        "object-cover object-top",
                        card.flipImage && "-scale-x-100",
                      )}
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
