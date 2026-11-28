"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/motion/StaggerChildren";
import { categoryData } from "../data/home-data";

export function CategoryGrid() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          subtitle="Categories"
          title="Shop by Category"
          description="Explore our wide range of grocery categories, all sourced from trusted local vendors."
        />
        <StaggerChildren className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categoryData.map((cat) => (
            <StaggerItem key={cat.name}>
              <div className="flex flex-col items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-6 text-center transition-shadow hover:shadow-md">
                <span className="text-4xl">{cat.emoji}</span>
                <span className="text-sm font-medium text-neutral-700">
                  {cat.name}
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
