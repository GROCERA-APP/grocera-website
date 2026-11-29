"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FadeIn } from "@/components/motion/FadeIn";
import { cn } from "@/lib/cn";
import type { FAQItem } from "@/types";

function FaqAccordionItem({
  index,
  question,
  answer,
  isOpen,
  onToggle,
}: {
  index: number;
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={`border transition-colors duration-200 ${
        isOpen
          ? "border-neutral-200 bg-white"
          : "border-transparent bg-[#F4F5F4] hover:bg-[#ECEEEC]"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left sm:px-7 sm:py-6"
      >
        <div className="flex flex-1 items-baseline gap-4 pr-2">
          <span className="w-6 shrink-0 font-sans text-[15px] font-normal text-neutral-400 sm:text-[16px]">
            {index + 1}.
          </span>
          <span
            className={`text-[15px] leading-snug transition-colors sm:text-[16px] ${
              isOpen
                ? "font-medium text-neutral-900"
                : "font-normal text-neutral-700"
            }`}
          >
            {question}
          </span>
        </div>

        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
            isOpen
              ? "border border-neutral-200 bg-white text-brand-primary"
              : "bg-brand-primary text-white shadow-[0_6px_14px_rgba(27,85,70,0.28)]"
          }`}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <line x1="8" y1="3" x2="8" y2="13" />
            <line x1="3" y1="8" x2="13" y2="8" />
          </svg>
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 sm:px-7 sm:pb-7">
              <p className="pl-10 pr-12 text-[14px] leading-relaxed text-neutral-600 sm:text-[15px]">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface FaqSectionProps {
  heading: string;
  items: FAQItem[];
  multiple?: boolean;
  defaultOpen?: number[] | "all";
  id?: string;
  className?: string;
}

export function FaqSection({
  heading,
  items,
  multiple = false,
  defaultOpen = [0],
  id = "faq",
  className,
}: FaqSectionProps) {
  const [openIndexes, setOpenIndexes] = useState<number[]>(
    defaultOpen === "all" ? items.map((_, i) => i) : defaultOpen,
  );

  const toggle = (i: number) =>
    setOpenIndexes((prev) =>
      prev.includes(i)
        ? prev.filter((x) => x !== i)
        : multiple
          ? [...prev, i]
          : [i],
    );

  return (
    <section id={id} className={cn("pt-8 pb-20 sm:pt-10 sm:pb-24", className)}>
      <div className="mx-auto w-full max-w-[1072px] px-4">
        <FadeIn>
          <h2 className="mx-auto max-w-2xl text-center font-sans text-3xl font-normal leading-none tracking-[-0.07em] text-neutral-400 sm:text-4xl lg:text-[48px]">
            {heading}
          </h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="mx-auto mt-10 max-w-[760px] space-y-3 sm:mt-12">
            {items.map((item, i) => (
              <FaqAccordionItem
                key={item.question}
                index={i}
                question={item.question}
                answer={item.answer}
                isOpen={openIndexes.includes(i)}
                onToggle={() => toggle(i)}
              />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
