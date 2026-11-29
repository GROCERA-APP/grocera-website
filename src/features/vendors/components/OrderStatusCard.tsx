"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { cn } from "@/lib/cn";
import { u } from "@/lib/design-units";
import { Icon } from "@/components/ui/Icon";
import { Trolley01Icon } from "@hugeicons/core-free-icons";

export type OrderStatus = "ready" | "picked-up" | "pending";

export interface OrderRow {
  id: string;
  status: OrderStatus;
  live?: boolean;
}

interface OrderStatusCardProps {
  title: string;
  total: number;
  orders: OrderRow[];
  x: number;
  y: number;
  width: number;
}

const STATUS = {
  ready: { label: "Ready", badge: "bg-brand-lime/15 text-brand-primary" },
  "picked-up": {
    label: "Picked Up",
    badge: "bg-brand-lime/15 text-brand-primary",
  },
  pending: { label: "Pending", badge: "bg-[#FFF3CC] text-[#D99A00]" },
} as const;

const CYCLE: OrderStatus[] = ["pending", "picked-up", "ready"];

const svg = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  width: "100%",
  height: "100%",
};

function StatusIcon({ status }: { status: OrderStatus }) {
  const pending = status === "pending";
  return (
    <span
      className={cn(
        "flex items-center justify-center rounded-full",
        pending
          ? "bg-[#FFF3CC] text-[#D99A00]"
          : "bg-brand-lime/15 text-brand-lime",
      )}
      style={{ width: u(13), height: u(13), padding: u(2.4) }}
    >
      {pending ? (
        <svg {...svg} strokeWidth={2.2}>
          <path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9" />
        </svg>
      ) : (
        <svg {...svg} strokeWidth={3}>
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      )}
    </span>
  );
}

export function OrderStatusCard({
  title,
  total,
  orders,
  x,
  y,
  width,
}: OrderStatusCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const [count, setCount] = useState(reduce ? total : 0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, total, {
      duration: 1.6,
      delay: 0.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setCount(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, total]);

  useEffect(() => {
    if (!inView || reduce) return;
    const id = setInterval(() => setStep((s) => (s + 1) % CYCLE.length), 2400);
    return () => clearInterval(id);
  }, [inView, reduce]);

  const rowStatus = (row: OrderRow): OrderStatus =>
    row.live && !reduce ? CYCLE[step] : row.status;

  return (
    <div
      ref={ref}
      className="absolute select-none"
      style={{
        left: u(x),
        top: u(y),
        width: u(width),
        height: u(136),
        perspective: u(160),
      }}
    >
      {/* Summary pill */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{ type: "spring", stiffness: 170, damping: 20, delay: 0.2 }}
        style={{
          rotateX: -10,
          left: u(8.5),
          width: u(155),
          height: u(42),
          borderRadius: u(15),
          padding: `0 ${u(14)} 0 ${u(11)}`,
          boxShadow: `0 ${u(6)} ${u(18)} rgba(0,0,0,0.14)`,
        }}
        className="absolute top-0 flex items-center bg-white"
      >
        <span
          className="shrink-0 text-neutral-800"
          style={{ width: u(15), height: u(15) }}
        >
          <Icon icon={Trolley01Icon} size={18} strokeWidth={1.5} />
        </span>
        <span
          className="text-neutral-700"
          style={{ marginLeft: u(7), fontSize: u(10) }}
        >
          {title}
        </span>
        <span
          className="ml-auto font-sans font-semibold italic text-neutral-900"
          style={{ fontSize: u(13) }}
        >
          {count}
        </span>
      </motion.div>

      {/* Orders list */}
      <motion.ul
        initial={{ opacity: 0, y: 14 }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{ type: "spring", stiffness: 170, damping: 20, delay: 0.4 }}
        style={{
          rotateX: 10,
          top: u(51),
          height: u(84.5),
          borderRadius: u(11),
          padding: `${u(7)} ${u(10)}`,
          boxShadow: `0 ${u(6)} ${u(18)} rgba(0,0,0,0.14)`,
        }}
        className="absolute inset-x-0 flex flex-col justify-between bg-white"
      >
        {orders.map((row, i) => {
          const status = rowStatus(row);
          const meta = STATUS[status];
          return (
            <motion.li
              key={row.id}
              initial={{ opacity: 0, x: -8 }}
              animate={inView ? { opacity: 1, x: 0 } : undefined}
              transition={{ delay: 0.6 + i * 0.12 }}
              className="flex items-center"
              style={{ height: u(22), fontSize: u(8.5) }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={status === "pending" ? "p" : "d"}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex"
                >
                  <StatusIcon status={status} />
                </motion.span>
              </AnimatePresence>
              <span className="text-neutral-700" style={{ marginLeft: u(8) }}>
                {row.id}
              </span>
              <span className="ml-auto flex justify-end">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={status}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2 }}
                    className={cn("rounded-full font-medium", meta.badge)}
                    style={{
                      fontSize: u(6.5),
                      padding: `${u(2.6)} ${u(7)}`,
                    }}
                  >
                    {meta.label}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.li>
          );
        })}
      </motion.ul>
    </div>
  );
}
