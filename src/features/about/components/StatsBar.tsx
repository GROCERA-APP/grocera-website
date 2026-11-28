"use client";

import {
  StaggerChildren,
  StaggerItem,
} from "@/components/motion/StaggerChildren";
import { aboutStats } from "../data/about-data";

export function StatsBar() {
  return (
    <section className="bg-brand-primary py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <StaggerChildren className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {aboutStats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="text-center">
                <p className="text-3xl font-bold text-white sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-white/70">{stat.label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
