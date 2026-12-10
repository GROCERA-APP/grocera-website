"use client";

import { useRef, type ComponentType } from "react";
import Image from "next/image";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/cn";

function AppleStoreIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="text-brand-primary"
      aria-hidden="true"
    >
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.09-.52 2.72-1.3z" />
    </svg>
  );
}

function GooglePlayIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.61 1.814L13.793 12 3.61 22.186a1.48 1.48 0 0 1-.482-1.106V2.92c0-.427.177-.817.482-1.106z"
        fill="#4285F4"
      />
      <path
        d="M17.228 8.565L13.793 12l3.435 3.435 3.882-2.208a1.45 1.45 0 0 0 0-2.454l-3.882-2.208z"
        fill="#FBBC05"
      />
      <path
        d="M3.61 22.186L13.793 12l3.435 3.435-12.31 7.003c-.48.273-1.016.178-1.308-.252z"
        fill="#EA4335"
      />
      <path
        d="M3.61 1.814c.292-.43.828-.525 1.308-.252l12.31 7.003L13.793 12 3.61 1.814z"
        fill="#34A853"
      />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export type CtaIconId =
  | "apple"
  | "google-play"
  | "arrow-up-right"
  | "arrow-right";

const ICONS: Record<CtaIconId, ComponentType> = {
  apple: AppleStoreIcon,
  "google-play": GooglePlayIcon,
  "arrow-up-right": ArrowUpRightIcon,
  "arrow-right": ArrowRightIcon,
};

export interface CtaAction {
  label: string;
  href: string;
  icon?: CtaIconId;
  iconPosition?: "left" | "right";
  className?: string;
}

export interface CtaBannerImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}

interface CtaBannerProps {
  heading: string;
  actions: CtaAction[];
  image: CtaBannerImage;
  actionsLayout?: "stack" | "row";

  layout?: "inset" | "bleed";

  frameLeft?: string;
  className?: string;
}

export function CtaBanner({
  heading,
  actions,
  image,
  actionsLayout = "stack",
  layout = "inset",
  frameLeft = "52.7%",
  className,
}: CtaBannerProps) {
  const isBleed = layout === "bleed";
  const bannerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(bannerRef, { once: true, amount: 0.12 });

  return (
    <section className={cn("relative pt-4 pb-8 sm:pt-6 sm:pb-12", className)}>
      {/* Black lower backdrop seamlessly joining into the black Footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[48%] bg-black"
      />

      <div
        ref={bannerRef}
        className="relative z-10 mx-auto w-full max-w-[1272px] px-4"
      >
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.985 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : undefined}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[24px] bg-brand-primary sm:rounded-[32px] lg:h-[529px] lg:rounded-[40px]"
          style={{
            boxShadow:
              "16px -12px 24px 0px #FFFFFF40 inset, -12px 12px 24px 0px #FFFFFF40 inset",
          }}
        >
          {/* Ambient drifting highlight across the green banner */}
          <motion.div
            aria-hidden="true"
            animate={{
              x: ["-10%", "12%", "-10%"],
              y: ["-6%", "8%", "-6%"],
              opacity: [0.35, 0.6, 0.35],
            }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full bg-radial from-white/15 via-white/5 to-transparent blur-2xl"
          />

          {/* Top decorative frame */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, y: -48 }}
            animate={isInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "pointer-events-none absolute hidden h-[449px] rounded-[100px] border-2 border-[#FFFFFF1A] bg-[#0000001A] lg:block",
              isBleed
                ? "-top-[321px] -right-24"
                : "-top-[373px] right-8 w-[480px] xl:right-[57px] xl:w-[552px]",
            )}
            style={isBleed ? { left: frameLeft } : undefined}
          />

          <div className="relative z-10 grid h-full items-end gap-0 lg:grid-cols-12">
            {/* Left column: headline + staggered buttons */}
            <div className="self-center px-6 pt-8 pb-6 sm:px-14 sm:pt-14 sm:pb-8 lg:col-span-6 lg:py-0 lg:pl-24 lg:pr-4">
              <motion.h2
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : undefined}
                transition={{
                  duration: 0.55,
                  delay: 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="whitespace-pre-line font-sans text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-[46px] lg:leading-[1.1]"
              >
                {heading}
              </motion.h2>

              <div
                className={cn(
                  "mt-8 flex items-start gap-3",
                  actionsLayout === "stack" ? "flex-col" : "flex-row flex-wrap",
                )}
              >
                {actions.map((action, i) => {
                  const ActionIcon = action.icon ? ICONS[action.icon] : null;
                  const isExternal = action.href.startsWith("http");
                  return (
                    <motion.div
                      key={action.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : undefined}
                      transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 22,
                        delay: 0.24 + i * 0.1,
                      }}
                      whileHover={{ scale: 1.03, x: 4 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <a
                        href={action.href}
                        {...(isExternal && {
                          target: "_blank",
                          rel: "noopener noreferrer",
                        })}
                        className={cn(
                          "inline-flex h-11 items-center gap-2.5 rounded-[8px] bg-white px-4 text-[13px] font-medium text-neutral-900 shadow-xs transition-colors duration-200 hover:bg-neutral-50",
                          action.className,
                        )}
                      >
                        {ActionIcon && action.iconPosition !== "right" && (
                          <ActionIcon />
                        )}
                        <span>{action.label}</span>
                        {ActionIcon && action.iconPosition === "right" && (
                          <ActionIcon />
                        )}
                      </a>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Right column: rounded frame + rising image */}
            <div className="flex justify-center px-4 pb-0 lg:block">
              <motion.div
                initial={{ opacity: 0, y: 60, scale: 0.96 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : undefined}
                transition={{
                  duration: 0.65,
                  delay: 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "flex w-full max-w-[300px] justify-center overflow-hidden rounded-t-[48px] border-2 border-b-0 border-[#FFFFFF1A] bg-[#0000001A] px-5 pt-7 sm:max-w-[440px] sm:rounded-t-[72px] sm:px-8 sm:pt-10 lg:absolute lg:h-[510px] lg:max-w-none lg:items-start lg:rounded-[100px] lg:border-b-2",
                  isBleed
                    ? "lg:top-[145px] lg:-right-24 lg:w-auto lg:justify-start lg:pl-[61px] lg:pr-0 lg:pt-[47px]"
                    : "lg:top-[92px] lg:right-8 lg:w-[480px] lg:px-0 lg:pt-[61px] xl:right-[57px] xl:w-[552px]",
                )}
                style={isBleed ? { left: frameLeft } : undefined}
              >
                <motion.div
                  initial={{ opacity: 0, y: 200, scale: 0.94 }}
                  animate={
                    isInView ? { opacity: 1, y: 0, scale: 1 } : undefined
                  }
                  transition={{
                    type: "spring",
                    stiffness: 115,
                    damping: 20,
                    mass: 0.9,
                    delay: 0.22,
                  }}
                  whileHover={{ scale: 1.025 }}
                  style={{ transformOrigin: "bottom center" }}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    unoptimized
                    priority
                    className={cn(
                      "block h-auto select-none",
                      image.className ??
                        "w-[220px] min-[400px]:w-[250px] sm:w-[320px] md:w-[350px] lg:w-[390px] xl:w-[420px]",
                    )}
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
