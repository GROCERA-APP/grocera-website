"use client";

import { useCallback } from "react";
import { motion } from "motion/react";

function MailIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

/** Short, pleasant click sound via the Web Audio API */
function playClickSound() {
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.12);
  } catch {
    /* silent fallback if AudioContext unavailable */
  }
}

export function ContactHero() {
  const handleGetInTouch = useCallback(() => {
    playClickSound();
    window.open(
      "https://mail.google.com/mail/?view=cm&to=hello@grocera.com",
      "_blank",
      "noopener,noreferrer"
    );
  }, []);

  const handleEmailClick = useCallback(() => {
    playClickSound();
    navigator.clipboard?.writeText("hello@grocera.com").catch(() => {});
    window.open(
      "https://mail.google.com/mail/?view=cm&to=hello@grocera.com",
      "_blank",
      "noopener,noreferrer"
    );
  }, []);

  return (
    <section className="pt-10 pb-20 sm:pt-14 sm:pb-28 lg:pb-36">
      <div className="mx-auto w-full max-w-[1072px] px-4">
        <div className="mx-auto max-w-xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="font-sans text-4xl font-bold tracking-[-0.04em] text-brand-primary sm:text-5xl lg:text-[54px] lg:leading-[1.06]"
          >
            Contact Us
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-neutral-600 sm:text-[15px]"
          >
            You can report all complaints, concerns or suggestions regarding our
            operations, including ESG-related matters, via email at{" "}
            <button
              type="button"
              onClick={handleEmailClick}
              className="font-medium text-neutral-900 underline decoration-neutral-900 underline-offset-2 transition-colors hover:text-brand-primary hover:decoration-brand-primary"
            >
              hello@grocera.com
            </button>
            .
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            className="mt-8"
          >
            <button
              type="button"
              onClick={handleGetInTouch}
              className="inline-flex h-11 items-center gap-2 rounded-[12px] bg-brand-lime px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-lime-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime focus-visible:ring-offset-2"
            >
              <MailIcon />
              Get in touch
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
