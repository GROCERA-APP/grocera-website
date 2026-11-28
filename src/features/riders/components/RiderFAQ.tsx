"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/motion/FadeIn";
import { cn } from "@/lib/cn";
import { riderFAQs } from "../data/rider-data";

export function RiderFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="FAQ"
          title="Frequently asked questions"
          description="Everything you need to know about riding with Grocera."
        />
        <FadeIn>
          <div className="mt-12 divide-y divide-neutral-200">
            {riderFAQs.map((faq, i) => (
              <div key={i} className="py-5">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="flex w-full items-center justify-between text-left"
                >
                  <span className="text-base font-medium text-neutral-900">
                    {faq.question}
                  </span>
                  <svg
                    className={cn(
                      "ml-4 h-5 w-5 shrink-0 text-neutral-500 transition-transform duration-200",
                      openIndex === i && "rotate-180"
                    )}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
                <div
                  className={cn(
                    "overflow-hidden transition-all duration-300",
                    openIndex === i ? "mt-3 max-h-40" : "max-h-0"
                  )}
                >
                  <p className="text-sm leading-relaxed text-neutral-600">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
