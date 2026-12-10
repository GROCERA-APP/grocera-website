"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { TornEdgeDivider } from "@/features/home/components/HeroBackdropSvg";
import { vendorHero } from "../data/vendor-data";

export function VendorHero() {
  return (
    <section className="relative overflow-hidden bg-[#F9F9F9] pb-12 sm:pb-16 lg:pb-20">
      {/* Upper #52A612 10% (#EEF6E7) band + torn-paper divider behind the top half of hero visual */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0"
      >
        <div className="h-[460px] w-full bg-[#EEF6E7] sm:h-[540px] lg:h-[600px]" />
        <TornEdgeDivider edge="bottom" fill="#EEF6E7" className="-mt-px" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1072px] px-4 pt-28 sm:pt-36 lg:pt-[152px]">
        {/* Centered Headline, Subtitle & CTAs */}
        <div className="mx-auto max-w-2xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="whitespace-pre-line font-sans text-4xl font-bold tracking-[-0.05em] text-brand-primary sm:text-5xl lg:text-[54px] lg:leading-[1.06]"
          >
            {vendorHero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-neutral-600 sm:text-[15px]"
          >
            {vendorHero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: "easeOut" }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href={vendorHero.primaryCTA.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center rounded-[10px] bg-brand-primary px-5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-brand-dark"
            >
              {vendorHero.primaryCTA.label}
            </a>
            <a
              href={vendorHero.secondaryCTA.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center rounded-[10px] border border-brand-primary/35 bg-transparent px-5 text-sm font-medium text-brand-primary transition-colors hover:border-brand-primary hover:bg-brand-primary/5"
            >
              {vendorHero.secondaryCTA.label}
            </a>
          </motion.div>
        </div>

        {/* Centered 543x469 Hero Visual straddling the torn green edge */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-10 w-full max-w-[543px] sm:mt-12"
        >
          <div className="relative overflow-hidden rounded-[24px] bg-neutral-200 shadow-lg sm:rounded-[32px]">
            <Image
              src={vendorHero.image}
              alt={vendorHero.imageAlt}
              width={543}
              height={469}
              unoptimized
              priority
              className="block h-auto w-full object-cover"
            />
          </div>

          {/* Left floating card: Total Orders 128 */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute top-4 -left-3 z-10 w-[180px] select-none sm:top-16 sm:-left-28 sm:w-[248px]"
          >
            <Image
              src="/images/hero/vendor-card-orders.svg"
              alt=""
              width={248}
              height={90}
              unoptimized
              className="h-auto w-full"
            />
          </motion.div>

          {/* Right floating card: Total Sales ₦450,205.46 */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.48,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pointer-events-none absolute bottom-3 -right-3 z-10 w-[170px] select-none sm:bottom-12 sm:-right-28 sm:w-[234px]"
          >
            <Image
              src="/images/hero/vendor-card-sales.svg"
              alt=""
              width={234}
              height={132}
              unoptimized
              className="h-auto w-full"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
