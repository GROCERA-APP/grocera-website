// "use client";

// import { useState, type ReactNode } from "react";
// import { motion } from "motion/react";
// import { cn } from "@/lib/cn";

// export interface StepAccordionItem {
//   id: string;
//   number: string;
//   title: string;
//   description: string;
//   /** Pastel background of the top area, e.g. "#EAF3E4" */
//   pastelBg: string;
//   /** Image or component shown in the top area while the step is open */
//   content: ReactNode;
// }

// interface StepAccordionProps {
//   items: StepAccordionItem[];
//   /** Optional controlled mode (e.g. so a button inside a step can open another) */
//   activeIndex?: number;
//   onActiveIndexChange?: (index: number) => void;
//   className?: string;
// }

// /**
//  * Horizontal accordion of pastel step cards (the home page "wishlist" cards).
//  * The open card shows its content + title/description; the others collapse to
//  * a narrow column with just the step number.
//  */
// export function StepAccordion({
//   items,
//   activeIndex: controlledIndex,
//   onActiveIndexChange,
//   className,
// }: StepAccordionProps) {
//   const [internalIndex, setInternalIndex] = useState(0);
//   const activeIndex = controlledIndex ?? internalIndex;
//   const setActiveIndex = (i: number) => {
//     setInternalIndex(i);
//     onActiveIndexChange?.(i);
//   };

//   return (
//     <div
//       className={cn(
//         "flex flex-col gap-4 lg:flex-row lg:items-stretch",
//         className,
//       )}
//     >
//       {items.map((step, index) => {
//         const isActive = index === activeIndex;
//         return (
//           <motion.div
//             key={step.id}
//             layout
//             transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
//             onClick={() => setActiveIndex(index)}
//             role="button"
//             tabIndex={0}
//             aria-expanded={isActive}
//             onKeyDown={(e) => {
//               if (e.key === "Enter" || e.key === " ") {
//                 e.preventDefault();
//                 setActiveIndex(index);
//               }
//             }}
//             className={cn(
//               "flex cursor-pointer flex-col overflow-hidden bg-white text-left transition-shadow",
//               isActive
//                 ? "lg:flex-[1_1_0%]"
//                 : "lg:w-[140px] lg:shrink-0 hover:brightness-[0.98]",
//             )}
//           >
//             {/* Top pastel illustration area */}
//             <div
//               style={{ backgroundColor: step.pastelBg }}
//               className={cn(
//                 "flex w-full items-center justify-center overflow-hidden transition-all duration-300",
//                 isActive
//                   ? "h-[350px] p-6 sm:h-[385px] sm:p-8"
//                   : "h-[72px] lg:h-[385px]",
//               )}
//             >
//               {isActive && step.content}
//             </div>

//             {/* Bottom white label bar */}
//             <div
//               className={cn(
//                 "flex bg-white transition-all",
//                 isActive
//                   ? "min-h-[116px] flex-col justify-center px-6 py-6 sm:min-h-[128px] sm:px-8"
//                   : "min-h-[72px] items-center justify-center px-4 py-4 lg:min-h-[128px]",
//               )}
//             >
//               {isActive ? (
//                 <div>
//                   <h3 className="font-sans text-xl font-normal tracking-[-0.04em] text-neutral-900 sm:text-2xl">
//                     <span className="mr-1.5 text-neutral-400">
//                       {step.number}.
//                     </span>
//                     {step.title}
//                   </h3>
//                   <p className="mt-1.5 text-xs leading-relaxed text-neutral-500 sm:text-sm">
//                     {step.description}
//                   </p>
//                 </div>
//               ) : (
//                 <span className="font-sans text-2xl font-normal tracking-[-0.04em] text-neutral-400 sm:text-[28px]">
//                   {step.number}
//                 </span>
//               )}
//             </div>
//           </motion.div>
//         );
//       })}
//     </div>
//   );
// }

"use client";

import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";

export interface StepAccordionItem {
  id: string;
  number: string;
  title: string;
  description: string;
  /** Pastel background of the top area, e.g. "#EAF3E4" */
  pastelBg: string;
  /** Image or component shown in the top area while the step is open */
  content: ReactNode;
  /** Full-bleed content (no padding) so an image can fill the whole pastel area */
  bleed?: boolean;
}

interface StepAccordionProps {
  items: StepAccordionItem[];
  /** Optional controlled mode (e.g. so a button inside a step can open another) */
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
  /** "brand" paints the open step's number + title in brand green (riders) */
  titleTone?: "default" | "brand";
  className?: string;
}

/**
 * Horizontal accordion of pastel step cards (the home page "wishlist" cards).
 * The open card shows its content + title/description; the others collapse to
 * a narrow column with just the step number.
 */
export function StepAccordion({
  items,
  activeIndex: controlledIndex,
  onActiveIndexChange,
  titleTone = "default",
  className,
}: StepAccordionProps) {
  const [internalIndex, setInternalIndex] = useState(0);
  const activeIndex = controlledIndex ?? internalIndex;
  const setActiveIndex = (i: number) => {
    setInternalIndex(i);
    onActiveIndexChange?.(i);
  };

  return (
    <div
      className={cn(
        "flex flex-col gap-4 lg:flex-row lg:items-stretch",
        className,
      )}
    >
      {items.map((step, index) => {
        const isActive = index === activeIndex;
        return (
          <motion.div
            key={step.id}
            layout
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setActiveIndex(index)}
            role="button"
            tabIndex={0}
            aria-expanded={isActive}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveIndex(index);
              }
            }}
            className={cn(
              "flex cursor-pointer flex-col overflow-hidden bg-white text-left transition-shadow",
              isActive
                ? "lg:flex-[1_1_0%]"
                : "lg:w-[140px] lg:shrink-0 hover:brightness-[0.98]",
            )}
          >
            {/* Top pastel illustration area */}
            <div
              style={{ backgroundColor: step.pastelBg }}
              className={cn(
                "flex w-full items-center justify-center overflow-hidden transition-all duration-300",
                isActive
                  ? cn("h-[350px] sm:h-[385px]", !step.bleed && "p-6 sm:p-8")
                  : "h-[72px] lg:h-[385px]",
              )}
            >
              {isActive &&
                (step.bleed ? (
                  <div className="relative h-full w-full">{step.content}</div>
                ) : (
                  step.content
                ))}
            </div>

            {/* Bottom white label bar */}
            <div
              className={cn(
                "flex bg-white transition-all",
                isActive
                  ? "min-h-[116px] flex-col justify-center px-6 py-6 sm:min-h-[128px] sm:px-8"
                  : "min-h-[72px] items-center justify-center px-4 py-4 lg:min-h-[128px]",
              )}
            >
              {isActive ? (
                <div>
                  <h3
                    className={cn(
                      "font-sans text-xl font-normal tracking-[-0.04em] sm:text-2xl",
                      titleTone === "brand"
                        ? "text-brand-primary"
                        : "text-neutral-900",
                    )}
                  >
                    <span
                      className={cn(
                        "mr-1.5",
                        titleTone === "brand"
                          ? "text-brand-primary"
                          : "text-neutral-400",
                      )}
                    >
                      {step.number}.
                    </span>
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-500 sm:text-sm">
                    {step.description}
                  </p>
                </div>
              ) : (
                <span className="font-sans text-2xl font-normal tracking-[-0.04em] text-neutral-400 sm:text-[28px]">
                  {step.number}
                </span>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
