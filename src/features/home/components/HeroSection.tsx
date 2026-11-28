"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { DownloadTrayIcon } from "@/components/ui/DownloadTrayIcon";
import { CreateWishlistModal } from "@/features/wishlist/components/CreateWishlistModal";
import { HeroBackdropSvg } from "./HeroBackdropSvg";
import { heroData } from "../data/home-data";

export function HeroSection() {
  const [wishlistModalOpen, setWishlistModalOpen] = useState(false);

  return (
    <>
      <section className="relative overflow-hidden pb-12 pt-28 sm:pb-16 sm:pt-36 lg:pb-20 lg:pt-[192px]">
      {/* Extracted Figma #1B5546 textured SVG spanning header + upper hero */}
      <HeroBackdropSvg className="absolute inset-x-0 top-0 z-0 h-[440px] w-full sm:h-[580px] lg:h-[719px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1072px] px-4">
        {/* Headline & CTAs */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="whitespace-pre-line text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.12]"
          >
            {heroData.headline}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: "easeOut" }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Button
              size="md"
              className="h-10 rounded-[12px] bg-white px-5 text-sm font-semibold text-neutral-900 hover:bg-neutral-100 focus-visible:ring-white"
              asChild
            >
              <Link href={heroData.primaryCTA.href}>
                <DownloadTrayIcon />
                {heroData.primaryCTA.label}
              </Link>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={() => setWishlistModalOpen(true)}
              className="h-10 cursor-pointer rounded-[12px] border border-white/25 bg-transparent px-5 text-sm font-medium text-white hover:border-white/50 hover:bg-white/10 hover:text-white focus-visible:ring-white"
            >
              {heroData.secondaryCTA.label}
            </Button>
          </motion.div>
        </div>

        {/* Hero visual frame (1040x480, radius 24px, top ~502px overlapping the torn bottom edge of the #1B5546 SVG) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="mt-12 w-full sm:mt-16 lg:mt-[112px]"
        >
          <div className="relative h-[260px] w-full overflow-hidden rounded-[24px] border border-black/5 bg-gradient-to-br from-[#EFE6D5] via-[#DFD1BA] to-[#C8B294] opacity-100 shadow-2xl sm:h-[380px] lg:h-[480px]">
            {/* Warm sunlit editorial visual placeholder until Figma hero photo is placed at /images/hero/hero-kitchen.jpg */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_35%,rgba(255,248,235,0.85),transparent_60%)]" />
            <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
              <span className="rounded-full bg-brand-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-primary">
                Hero Image Container
              </span>
              <p className="mt-3 max-w-md text-sm text-neutral-700">
                Add your exported Figma hero photo at{" "}
                <code className="rounded bg-white/70 px-1.5 py-0.5 text-xs font-medium text-neutral-900">
                  public/images/hero/hero-kitchen.jpg
                </code>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>

      <AnimatePresence>
        {wishlistModalOpen && (
          <CreateWishlistModal onClose={() => setWishlistModalOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
