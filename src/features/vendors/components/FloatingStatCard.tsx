"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { u } from "@/lib/design-units";

interface FloatingStatCardProps {
  icon: ReactNode;
  label: string;
  value: number;
  suffix?: string;
  x: number;
  y: number;
  width: number;
  rotateX?: number;
  rotateY?: number;
  perspective?: number;
  delay?: number;
}

export function FloatingStatCard({
  icon,
  label,
  value,
  suffix = "",
  x,
  y,
  width,
  rotateX = 7,
  rotateY = -5,
  perspective = 82.5,
  delay = 0.3,
}: FloatingStatCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration: 1.4,
      delay: delay + 0.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, value, delay]);

  return (
    <div
      ref={ref}
      className="absolute select-none"
      style={{
        left: u(x),
        top: u(y),
        width: u(width),
        perspective: u(perspective),
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{ type: "spring", stiffness: 160, damping: 20, delay }}
        style={{
          rotateX,
          rotateY,
          borderRadius: u(13),
          padding: `${u(12)} ${u(16)} ${u(12)}`,
          boxShadow: `0 ${u(6)} ${u(18)} rgba(0,0,0,0.14), 0 ${u(1)} ${u(3)} rgba(0,0,0,0.08)`,
        }}
        className="bg-white"
      >
        <div
          className="text-brand-lime"
          style={{ height: u(14), width: u(16) }}
        >
          {icon}
        </div>
        <p
          className="text-neutral-500"
          style={{ marginTop: u(16), fontSize: u(13), lineHeight: u(16) }}
        >
          {label}
        </p>
        <p
          className="font-sans font-semibold tracking-[-0.03em] text-brand-primary"
          style={{ marginTop: u(12), fontSize: u(21), lineHeight: u(25) }}
        >
          {shown.toLocaleString("en-US")}
          {suffix}
        </p>
      </motion.div>
    </div>
  );
}
