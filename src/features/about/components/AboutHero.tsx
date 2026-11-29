"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { aboutHero } from "../data/about-data";

export function AboutHero() {
  return (
    <section className="pt-10 pb-12 sm:pt-14 sm:pb-16">
      <div className="mx-auto w-full max-w-[1072px] px-4">
        <div className="mx-auto max-w-2xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="whitespace-pre-line font-sans text-4xl font-bold tracking-[-0.05em] text-brand-primary sm:text-5xl lg:text-[54px] lg:leading-[1.06]"
          >
            {aboutHero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: "easeOut" }}
            className="mx-auto mt-5 max-w-[650px] text-sm leading-tight text-neutral-600 sm:text-[15px]"
          >
            {aboutHero.description}
          </motion.p>
        </div>

        {/* 1040x480 rounded-[24px] hero image */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="relative mt-12 overflow-hidden rounded-[24px] bg-neutral-200 sm:mt-14"
          style={{ minHeight: 220, height: "clamp(220px, 40vw, 480px)" }}
        >
          <Image
            src={aboutHero.image}
            alt={aboutHero.imageAlt}
            fill
            unoptimized
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1040px"
            className="object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
