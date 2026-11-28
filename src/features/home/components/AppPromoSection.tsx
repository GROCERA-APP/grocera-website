"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";
import { stats } from "../data/home-data";

export function AppPromoSection() {
  return (
    <section className="bg-brand-primary py-16 sm:py-20">
      <div className="mx-auto w-full max-w-[1072px] px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Text content */}
          <FadeIn direction="left">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Download the Grocera App
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-white/80">
                Get exclusive deals, track your orders in real time, and enjoy a
                seamless shopping experience right from your phone.
              </p>
              <div className="mt-8">
                <Button variant="secondary" size="lg" asChild>
                  <Link href="/wishlist">Join the Waitlist</Link>
                </Button>
              </div>
            </div>
          </FadeIn>

          {/* Stats grid */}
          <FadeIn direction="right">
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-white/10 p-6 text-center backdrop-blur-sm"
                >
                  <p className="text-3xl font-bold text-white">
                    {stat.value}
                    <span className="text-brand-accent">{stat.suffix}</span>
                  </p>
                  <p className="mt-1 text-sm text-white/70">{stat.label}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
