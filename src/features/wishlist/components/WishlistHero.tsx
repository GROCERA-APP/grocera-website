"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { FadeIn } from "@/components/motion/FadeIn";
import { CreateWishlistModal } from "./CreateWishlistModal";

export function WishlistHero() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <section className="bg-[#F5F5F5] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <FadeIn>
              <h1 className="font-sans text-4xl font-bold tracking-[-0.04em] text-neutral-900 sm:text-5xl">
                Build your grocery wishlist
              </h1>
            </FadeIn>
            <FadeIn delay={0.15}>
              <p className="mt-5 text-base leading-relaxed text-neutral-500 sm:text-lg">
                Add the groceries you need, set quantities, and share your list with anyone — instantly.
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="mt-10">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-[12px] bg-brand-lime px-7 py-3.5 text-[15px] font-semibold text-white shadow-md transition hover:bg-brand-lime-hover active:scale-[0.98]"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                    <path d="M8 1v14M1 8h14" stroke="white" strokeWidth="1.75" strokeLinecap="round" />
                  </svg>
                  Create Wishlist
                </button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {modalOpen && (
          <CreateWishlistModal onClose={() => setModalOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
