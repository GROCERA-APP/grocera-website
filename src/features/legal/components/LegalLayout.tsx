"use client";

import type { ReactNode } from "react";
import { TableOfContents } from "./TableOfContents";
import { SectionBlock } from "./SectionBlock";
import { TornEdgeDivider } from "@/features/home/components/HeroBackdropSvg";
import { CtaBannerSection } from "@/features/home/components/CtaBannerSection";
import type { LegalSection } from "@/types";

interface LegalLayoutProps {
  title: ReactNode;
  effectiveDate?: string;
  lastUpdated?: string;
  introMeta?: { label: string; value: string }[];
  uppercaseSectionTitles?: boolean;
  sectionNumberSuffix?: string;
  sections: LegalSection[];
}

export function LegalLayout({
  title,
  effectiveDate,
  lastUpdated,
  introMeta,
  uppercaseSectionTitles = true,
  sectionNumberSuffix = "",
  sections,
}: LegalLayoutProps) {
  const showDates = Boolean(effectiveDate || lastUpdated);

  return (
    <div className="overflow-x-hidden bg-[#F9F9F9]">
      {/* Soft green header banner spanning behind overlaid Navbar + title + torn edge */}
      <div className="bg-[#EAF3E4] pt-28 pb-10 sm:pt-36 sm:pb-14 lg:pt-[152px]">
        <div className="mx-auto w-full max-w-[1072px] px-4 text-center">
          <h1 className="font-sans text-4xl font-bold tracking-[-0.04em] text-brand-primary sm:text-5xl lg:text-[50px] lg:leading-[1.08]">
            {title}
          </h1>
          {showDates && (
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-[13px]">
              <span>
                <span className="text-brand-lime">Effective Date: </span>
                <span className="font-medium text-neutral-800">
                  {effectiveDate ?? lastUpdated}
                </span>
              </span>
              {lastUpdated && (
                <span>
                  <span className="text-brand-lime">Last Updated: </span>
                  <span className="font-medium text-neutral-800">
                    {lastUpdated}
                  </span>
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Matching torn-paper bottom edge into #F9F9F9 */}
      <TornEdgeDivider edge="bottom" fill="#EAF3E4" className="-mt-px" />

      {/* Main two-column legal document */}
      <div className="mx-auto w-full max-w-[1072px] px-4 py-12 sm:py-16">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[235px_minmax(0,1fr)] lg:gap-[60px]">
          <TableOfContents sections={sections} />
          <div className="min-w-0 space-y-10">
            {introMeta && introMeta.length > 0 && (
              <div className="space-y-1.5 text-sm leading-relaxed">
                {introMeta.map((item) => (
                  <p key={item.label}>
                    <span className="text-brand-lime">{item.label}: </span>
                    <span className="text-neutral-800">{item.value}</span>
                  </p>
                ))}
              </div>
            )}
            {sections.map((section) => (
              <SectionBlock
                key={section.id}
                section={section}
                uppercaseTitle={uppercaseSectionTitles}
                numberSuffix={sectionNumberSuffix}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Reusable bottom CTA banner */}
      <CtaBannerSection />
    </div>
  );
}
