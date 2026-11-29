// "use client";

// import Image from "next/image";
// import { FadeIn } from "@/components/motion/FadeIn";
// import {
//   StaggerChildren,
//   StaggerItem,
// } from "@/components/motion/StaggerChildren";
// import { cn } from "@/lib/cn";

// export interface OpportunityCard {
//   id: string;
//   title: string;
//   description: string;
//   image: string;
//   imageAlt: string;
//   /** Background behind the image, e.g. "#FFF9E6" (for transparent mockups) */
//   imageBg?: string;
//   /**
//    * Phone/screen mockup mode: the image keeps its natural proportions at the
//    * given width, sits `top` from the top edge, and is cropped by the bottom.
//    * Export the asset as a transparent PNG/WebP at 2-3x for a sharp result.
//    */
//   mockup?: {
//     /** Width of the mockup, e.g. "56%" or "200px" */
//     width: string;
//     /** Gap above the mockup, e.g. "34px". Ignored if `bottom` is set. */
//     top?: string;
//     /**
//      * Anchor to the bottom edge instead, e.g. "0px" (touches the bottom) or
//      * "-40px" (pushed 40px past it, so it is cropped more). The phone then
//      * always reaches the bottom, whatever the image height.
//      */
//     bottom?: string;
//   };
// }

// interface OpportunityCardsProps {
//   /** Use "\n" for a line break */
//   heading: string;
//   cards: OpportunityCard[];
//   id?: string;
//   className?: string;
// }

// /**
//  * "More opportunities for your ..." section: heading + 3 image cards.
//  * Shared by Vendors and Riders pages.
//  */
// export function OpportunityCards({
//   heading,
//   cards,
//   id = "opportunities",
//   className,
// }: OpportunityCardsProps) {
//   return (
//     <section id={id} className={cn("pt-8 pb-16 sm:pt-10 sm:pb-20", className)}>
//       <div className="mx-auto w-full max-w-[1072px] px-4">
//         <FadeIn>
//           <h2 className="mx-auto max-w-2xl whitespace-pre-line text-center font-sans text-3xl font-normal leading-none tracking-[-0.07em] text-neutral-400 sm:text-4xl lg:text-[48px]">
//             {heading}
//           </h2>
//         </FadeIn>

//         <StaggerChildren className="mt-12 grid grid-cols-1 gap-4 opacity-100 md:grid-cols-2 lg:grid-cols-3">
//           {cards.map((card) => (
//             <StaggerItem key={card.id} className="h-full">
//               <article className="group flex h-full flex-col overflow-hidden border border-neutral-200 bg-white md:h-auto lg:h-[460px]">
//                 <div
//                   className="relative h-[230px] w-full shrink-0 overflow-hidden bg-neutral-100 sm:h-[260px] lg:h-[295px]"
//                   style={
//                     card.imageBg ? { backgroundColor: card.imageBg } : undefined
//                   }
//                 >
//                   {card.mockup ? (
//                     <div
//                       className="absolute left-1/2 -translate-x-1/2 transition-transform duration-300 group-hover:scale-[1.02]"
//                       style={{
//                         width: card.mockup.width,
//                         ...(card.mockup.bottom !== undefined
//                           ? { bottom: card.mockup.bottom }
//                           : { top: card.mockup.top ?? 0 }),
//                       }}
//                     >
//                       <Image
//                         src={card.image}
//                         alt={card.imageAlt}
//                         width={600}
//                         height={1200}
//                         unoptimized
//                         className="block h-auto w-full"
//                       />
//                     </div>
//                   ) : (
//                     <Image
//                       src={card.image}
//                       alt={card.imageAlt}
//                       fill
//                       unoptimized
//                       sizes="(max-width: 768px) 100vw, 33vw"
//                       className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
//                     />
//                   )}
//                 </div>

//                 <div className="flex flex-1 flex-col justify-center px-6 py-6 lg:px-8">
//                   <h3 className="font-sans text-xl font-normal leading-tight tracking-[-0.04em] text-neutral-900 sm:text-[24px]">
//                     {card.title}
//                   </h3>
//                   <p className="mt-2 text-[13px] font-normal leading-relaxed text-neutral-600 sm:mt-3 sm:text-[14px]">
//                     {card.description}
//                   </p>
//                 </div>
//               </article>
//             </StaggerItem>
//           ))}
//         </StaggerChildren>
//       </div>
//     </section>
//   );
// }

"use client";

import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/motion/StaggerChildren";
import { cn } from "@/lib/cn";

export interface OpportunityCard {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Background behind the image, e.g. "#FFF9E6" (for transparent mockups) */
  imageBg?: string;
  /**
   * Phone/screen mockup mode: the image keeps its natural proportions at the
   * given width, sits `top` from the top edge, and is cropped by the bottom.
   * Export the asset as a transparent PNG/WebP at 2-3x for a sharp result.
   */
  mockup?: {
    /** Width of the mockup, e.g. "56%" or "200px" */
    width: string;
    /** Gap above the mockup, e.g. "34px". Ignored if `bottom` is set. */
    top?: string;
    /**
     * Anchor to the bottom edge instead, e.g. "0px" (touches the bottom) or
     * "-40px" (pushed 40px past it, so it is cropped more). The phone then
     * always reaches the bottom, whatever the image height.
     */
    bottom?: string;
  };
}

interface OpportunityCardsProps {
  /** Use "\n" for a line break */
  heading: string;
  cards: OpportunityCard[];
  /**
   * Floating UI drawn over a card's image, keyed by card id. The image area
   * is a 334x280 design frame: overlays size and place themselves with
   * `var(--u)` (1 Figma px), so they scale exactly with the image.
   */
  overlays?: Record<string, ReactNode>;
  id?: string;
  className?: string;
}

/**
 * "More opportunities for your ..." section: heading + 3 image cards.
 * Shared by Vendors and Riders pages.
 */
export function OpportunityCards({
  heading,
  cards,
  overlays,
  id = "opportunities",
  className,
}: OpportunityCardsProps) {
  return (
    <section id={id} className={cn("pt-8 pb-16 sm:pt-10 sm:pb-20", className)}>
      <div className="mx-auto w-full max-w-[1100px] px-4">
        <FadeIn>
          <h2 className="mx-auto max-w-2xl whitespace-pre-line text-center font-sans text-3xl font-normal leading-none tracking-[-0.07em] text-neutral-400 sm:text-4xl lg:text-[48px]">
            {heading}
          </h2>
        </FadeIn>

        <StaggerChildren className="mt-12 grid grid-cols-1 gap-4 opacity-100 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <StaggerItem key={card.id} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden border border-neutral-200 bg-white md:h-auto lg:h-[460px]">
                <div
                  className="@container relative aspect-[334/280] w-full shrink-0 overflow-hidden bg-neutral-100"
                  style={
                    card.imageBg ? { backgroundColor: card.imageBg } : undefined
                  }
                >
                  {card.mockup ? (
                    <div
                      className="absolute left-1/2 -translate-x-1/2 transition-transform duration-300 group-hover:scale-[1.02]"
                      style={{
                        width: card.mockup.width,
                        ...(card.mockup.bottom !== undefined
                          ? { bottom: card.mockup.bottom }
                          : { top: card.mockup.top ?? 0 }),
                      }}
                    >
                      <Image
                        src={card.image}
                        alt={card.imageAlt}
                        width={600}
                        height={1200}
                        unoptimized
                        className="block h-auto w-full"
                      />
                    </div>
                  ) : (
                    <Image
                      src={card.image}
                      alt={card.imageAlt}
                      fill
                      unoptimized
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  )}
                  {overlays?.[card.id] && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      // 1 design px (Figma 334x280 frame) = var(--u)
                      style={{ "--u": "calc(100cqw / 334)" } as CSSProperties}
                    >
                      {overlays[card.id]}
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-center px-6 py-6 lg:px-8">
                  <h3 className="font-sans text-xl font-normal leading-tight tracking-[-0.04em] text-neutral-900 sm:text-[24px]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[13px] font-normal leading-relaxed text-neutral-600 sm:mt-3 sm:text-[14px]">
                    {card.description}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
