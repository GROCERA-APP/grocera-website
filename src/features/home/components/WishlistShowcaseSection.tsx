"use client";

import { useState } from "react";
import { motion, AnimatePresence, type Transition } from "motion/react";
import { FadeIn } from "@/components/motion/FadeIn";
import { CATEGORY_ICONS } from "./CategoryIcons";
import { WishlistStepCards } from "./WishlistStepCards";
import {
  wishlistShowcaseData,
  type FloatingCategoryPill,
} from "../data/home-data";

/* ------------------------------------------------------------------ */
/*  Crazy hover animations for category pills                        */
/* ------------------------------------------------------------------ */

interface HoverPreset {
  hover: Record<string, number | number[]>;
  transition: Transition;
  iconHover: Record<string, number | number[]>;
}

/** Each pill index gets a distinct, wild animation preset. */
const hoverPresets: HoverPreset[] = [
  // 0 — Jelly bounce + spin icon
  {
    hover: { scale: 1.25, rotate: -6, y: -12 },
    transition: { type: "spring", stiffness: 600, damping: 10, mass: 0.5 },
    iconHover: { rotate: 360, scale: 1.3 },
  },
  // 1 — Rubber-band stretch
  {
    hover: { scaleX: 1.3, scaleY: 0.85, y: -8, rotate: 3 },
    transition: { type: "spring", stiffness: 500, damping: 8 },
    iconHover: { y: -6, rotate: -20 },
  },
  // 2 — Pop & wiggle
  {
    hover: { scale: 1.2, y: -10 },
    transition: { duration: 0.5, ease: "easeOut" },
    iconHover: { rotate: -360, scale: 1.4 },
  },
  // 3 — Float up high + pulse
  {
    hover: { y: -20, rotate: -3 },
    transition: { duration: 0.6, ease: "easeOut" },
    iconHover: { rotate: 180 },
  },
  // 4 — Tilt & flip
  {
    hover: { rotateY: 15, rotateX: -10, scale: 1.15, y: -8 },
    transition: { type: "spring", stiffness: 400, damping: 12 },
    iconHover: { rotateY: 360 },
  },
  // 5 — Shake frenzy
  {
    hover: { y: -6, scale: 1.1 },
    transition: { duration: 0.4, ease: "easeInOut" },
    iconHover: { scale: 1.2 },
  },
  // 6 — Squash & launch
  {
    hover: { scaleY: 1.3, scaleX: 0.9, y: -16 },
    transition: { duration: 0.45, ease: "easeOut" },
    iconHover: { y: -8, rotate: 270 },
  },
  // 7 — Swing pendulum
  {
    hover: { y: -6, scale: 1.1 },
    transition: { duration: 0.6 },
    iconHover: { rotate: -180, scale: 1.3 },
  },
  // 8 — Zoom blast
  {
    hover: { scale: 1.35, y: -14 },
    transition: { type: "spring", stiffness: 700, damping: 12, mass: 0.4 },
    iconHover: { scale: 1.6, rotate: 90 },
  },
  // 9 — Drunk wobble
  {
    hover: { y: -10, scale: 1.12 },
    transition: { duration: 0.7, ease: "easeInOut" },
    iconHover: { rotate: -540, scale: 1.2 },
  },
  // 10 — Slingshot up
  {
    hover: { y: -24, scale: 1.2, rotate: -5 },
    transition: { duration: 0.5, ease: "easeOut" },
    iconHover: { y: -10, rotate: 450 },
  },
];

/** Burst particles on hover */
function HoverParticles({ active }: { active: boolean }) {
  return (
    <AnimatePresence>
      {active &&
        Array.from({ length: 6 }).map((_, i) => {
          const angle = (i / 6) * 360;
          const rad = (angle * Math.PI) / 180;
          const dist = 28 + ((i * 7) % 14);
          return (
            <motion.span
              key={i}
              initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              animate={{
                opacity: 0,
                scale: 0,
                x: Math.cos(rad) * dist,
                y: Math.sin(rad) * dist,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="pointer-events-none absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-white/60"
            />
          );
        })}
    </AnimatePresence>
  );
}

function AnimatedCategoryPill({
  pill,
  index,
}: {
  pill: FloatingCategoryPill;
  index: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const preset = hoverPresets[index % hoverPresets.length];
  const VectorIcon = pill.iconId ? CATEGORY_ICONS[pill.iconId] : null;

  return (
    <motion.div
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 20, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
      whileHover={preset.hover}
      transition={preset.transition}
      className="relative inline-flex h-10 cursor-pointer items-center gap-2.5 rounded-[12px] border border-white/10 bg-white/10 px-4 text-xs font-normal text-white/95 shadow-xs backdrop-blur-xs select-none"
      style={{ perspective: 800 }}
    >
      {/* Glow ring on hover */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-[12px]"
        animate={
          isHovered
            ? {
                boxShadow: [
                  "0 0 0px rgba(82,166,17,0)",
                  "0 0 20px rgba(82,166,17,0.5)",
                  "0 0 8px rgba(82,166,17,0.3)",
                ],
              }
            : { boxShadow: "0 0 0px rgba(82,166,17,0)" }
        }
        transition={{ duration: 0.5 }}
      />

      {/* Burst particles */}
      <HoverParticles active={isHovered} />

      {/* Icon with its own micro-animation */}
      <motion.span
        className="inline-flex"
        animate={isHovered ? preset.iconHover : { rotate: 0, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 14 }}
      >
        {VectorIcon ? (
          <VectorIcon size={20} />
        ) : (
          <span aria-hidden="true">{pill.emoji}</span>
        )}
      </motion.span>

      <span className="relative z-10">{pill.label}</span>
    </motion.div>
  );
}

export function WishlistShowcaseSection() {
  return (
    <section className="pt-8 sm:pt-12">
      {/* Section Heading on #F9F9F9 */}
      <div className="mx-auto w-full max-w-[1072px] px-4">
        <FadeIn>
          <h2 className="mx-auto max-w-2xl whitespace-pre-line text-center font-sans text-3xl font-normal leading-none tracking-[-0.07em] text-neutral-400 sm:text-4xl lg:text-[48px]">
            {wishlistShowcaseData.heading}
          </h2>
        </FadeIn>

        {/* Interactive 3-step cards straddling the #F9F9F9 -> #1B5546 seam */}
        <FadeIn delay={0.1} className="relative z-10 mt-12">
          <WishlistStepCards steps={wishlistShowcaseData.steps} />
        </FadeIn>
      </div>

      {/* Lower #1B5546 band overlapping behind the card bottom bar + floating grocery pills */}
      <div className="relative z-0 -mt-[128px] bg-brand-primary pt-[152px] pb-16 sm:pb-20">
        <div className="mx-auto w-full max-w-[1440px] px-4">
          {/* Desktop organic scattered layout spanning full 1440px band */}
          <div className="relative hidden h-[240px] w-full lg:block">
            {wishlistShowcaseData.floatingCategories.map((pill, i) => (
              <div
                key={pill.label}
                style={{
                  position: "absolute",
                  top: pill.desktopStyle.top,
                  left: pill.desktopStyle.left,
                  transform: pill.desktopStyle.rotate
                    ? `rotate(${pill.desktopStyle.rotate}deg)`
                    : undefined,
                }}
              >
                <AnimatedCategoryPill pill={pill} index={i} />
              </div>
            ))}
          </div>

          {/* Mobile / tablet wrapped layout */}
          <div className="flex flex-wrap items-center justify-center gap-3 lg:hidden">
            {wishlistShowcaseData.floatingCategories.map((pill, i) => (
              <AnimatedCategoryPill key={pill.label} pill={pill} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
