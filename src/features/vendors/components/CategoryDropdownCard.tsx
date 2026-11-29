"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { cn } from "@/lib/cn";
import { u } from "@/lib/design-units";

export interface DropdownOption {
  label: string;
  icon: ReactNode;
}

interface CategoryDropdownCardProps {
  label: string;
  options: DropdownOption[];

  x: number;
  y: number;
  width: number;

  intervalMs?: number;
}

const PILL_H = 28.5;
const LIST_TOP = 34.3;
const LIST_H = 126.2;

export function CategoryDropdownCard({
  label,
  options,
  x,
  y,
  width,
  intervalMs = 1800,
}: CategoryDropdownCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setOpen(true), 700);
    return () => clearTimeout(t);
  }, [inView]);

  useEffect(() => {
    if (!open || reduce) return;
    const id = setInterval(
      () => setActive((i) => (i + 1) % options.length),
      intervalMs,
    );
    return () => clearInterval(id);
  }, [open, reduce, options.length, intervalMs]);

  return (
    <div
      ref={ref}
      className="absolute select-none"
      style={{
        left: u(x),
        top: u(y),
        width: u(width),
        height: u(LIST_TOP + LIST_H),
        perspective: u(185),
      }}
    >
      {/* Closed select */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
        style={{
          rotateX: 0,
          height: u(PILL_H),
          borderRadius: u(10),
          padding: `0 ${u(11)}`,
          fontSize: u(11.5),
          boxShadow: `0 ${u(4)} ${u(14)} rgba(0,0,0,0.12)`,
        }}
        className="absolute inset-x-0 top-0 flex items-center justify-between bg-white text-neutral-800"
      >
        <span>{label}</span>
        <motion.svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ width: u(14), height: u(14) }}
          animate={{ rotate: open ? 0 : 180 }}
          transition={{ duration: 0.3 }}
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </motion.svg>
      </motion.div>

      {/* Open list */}
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 22 }}
            style={{
              rotateX: -10,
              top: u(LIST_TOP),
              height: u(LIST_H),
              borderRadius: u(9),
              padding: u(5.5),
              boxShadow: `0 ${u(6)} ${u(18)} rgba(0,0,0,0.14)`,
            }}
            className="absolute inset-x-0 flex flex-col justify-between bg-white"
          >
            {options.map((opt, i) => (
              <motion.li
                key={opt.label}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.07 * i + 0.1 }}
                style={{
                  height: u(22.6),
                  borderRadius: u(6),
                  padding: `0 ${u(8)}`,
                  gap: u(8),
                  fontSize: u(9),
                }}
                className={cn(
                  "flex items-center whitespace-nowrap transition-colors duration-500",
                  active === i
                    ? "bg-brand-lime/15 text-brand-primary"
                    : "text-neutral-700",
                )}
              >
                <span
                  className="flex shrink-0 items-center justify-center"
                  style={{ width: u(11.5), height: u(11.5) }}
                >
                  {opt.icon}
                </span>
                {opt.label}
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
