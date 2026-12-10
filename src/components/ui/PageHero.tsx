"use client";

import Image from "next/image";
import Link from "next/link";
import { type ReactNode } from "react";
import { motion } from "motion/react";
import { HeroVideo } from "@/components/ui/HeroVideo";
import { TornEdgeDivider } from "@/features/home/components/HeroBackdropSvg";
import { cn } from "@/lib/cn";

export interface HeroAction {
  label: string;
  href: string;
}

export interface HeroFloating {
  /** Image, text card, anything */
  content: ReactNode;
  /** Positioning + width classes, e.g. "top-4 -left-3 w-[180px] sm:top-16 sm:-left-28" */
  className: string;
}

interface PageHeroProps {
  /** Use "\n" for a line break */
  headline: string;
  description: string;
  primaryCTA: HeroAction;
  secondaryCTA: HeroAction;
  /** Image (vendors). When `video` is set, this is the poster + sets the aspect ratio. */
  image: { src: string; alt: string; width: number; height: number };
  /** Looping muted background-style video (riders). Replaces the image when set. */
  video?: { src: string; type?: string };
  /** Colour of the top band behind the headline, e.g. "#EEF6E7" */
  bandColor: string;
  /** Rounded image + shadow (vendors) or square image (riders). Default true. */
  imageRounded?: boolean;
  floatingLeft?: HeroFloating;
  floatingRight?: HeroFloating;
  className?: string;
}

/**
 * Page hero: tinted band with torn bottom edge, centered headline + CTAs and a
 * hero image straddling the edge with up to two floating cards.
 * Shared by Vendors and Riders pages.
 */
export function PageHero({
  headline,
  description,
  primaryCTA,
  secondaryCTA,
  image,
  video,
  bandColor,
  imageRounded = true,
  floatingLeft,
  floatingRight,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-[#F9F9F9] pb-12 sm:pb-16 lg:pb-20",
        className,
      )}
    >
      {/* Tinted band + torn-paper divider behind the top half of the hero image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0"
      >
        <div
          className="h-[460px] w-full sm:h-[540px] lg:h-[600px]"
          style={{ backgroundColor: bandColor }}
        />
        <TornEdgeDivider edge="bottom" fill={bandColor} className="-mt-px" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1072px] px-4 pt-28 sm:pt-36 lg:pt-[152px]">
        <div className="mx-auto max-w-2xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="whitespace-pre-line font-sans text-4xl font-bold tracking-[-0.05em] text-brand-primary sm:text-5xl lg:text-[54px] lg:leading-[1.06]"
          >
            {headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-neutral-600 sm:text-[15px]"
          >
            {description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: "easeOut" }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3"
          >
            {/* <a
              href={primaryCTA.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center rounded-[10px] bg-brand-primary px-5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-brand-dark"
            >
              {primaryCTA.label}
            </a>
            <a
              href={secondaryCTA.href}
               target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center rounded-[10px] border border-brand-primary/35 bg-transparent px-5 text-sm font-medium text-brand-primary transition-colors hover:border-brand-primary hover:bg-brand-primary/5"
            >
              {secondaryCTA.label}
            </a> */}
            <Link
              href={primaryCTA.href}
              className="inline-flex h-10 items-center justify-center rounded-[10px] bg-brand-primary px-5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-brand-dark"
            >
              {primaryCTA.label}
            </Link>
            <Link
              href={secondaryCTA.href}
              className="inline-flex h-10 items-center justify-center rounded-[10px] border border-brand-primary/35 bg-transparent px-5 text-sm font-medium text-brand-primary transition-colors hover:border-brand-primary hover:bg-brand-primary/5"
            >
              {secondaryCTA.label}
            </Link>
          </motion.div>
        </div>

        {/* Hero visual straddling the torn edge */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-10 w-full max-w-[543px] sm:mt-12"
        >
          <div
            className={cn(
              "relative overflow-hidden bg-neutral-200",
              imageRounded && "rounded-[24px] shadow-lg sm:rounded-[32px]",
            )}
          >
            {video ? (
              <div
                className="relative w-full"
                style={{ aspectRatio: `${image.width} / ${image.height}` }}
              >
                <HeroVideo src={video.src} poster={image.src} alt={image.alt} />
              </div>
            ) : (
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                unoptimized
                priority
                className="block h-auto w-full object-cover"
              />
            )}
          </div>

          {floatingLeft && (
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "pointer-events-none absolute z-10 select-none",
                floatingLeft.className,
              )}
            >
              {floatingLeft.content}
            </motion.div>
          )}

          {floatingRight && (
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.48,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "pointer-events-none absolute z-10 select-none",
                floatingRight.className,
              )}
            >
              {floatingRight.content}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
