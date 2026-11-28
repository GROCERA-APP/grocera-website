"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { FadeIn } from "@/components/motion/FadeIn";

export function WaitlistForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="waitlist" className="bg-brand-primary py-16 sm:py-20 scroll-mt-16">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
        <FadeIn>
          <h2 className="text-3xl font-bold text-white">Join the waitlist</h2>
          <p className="mt-4 text-white/80">
            Be among the first to experience Grocera when we launch. Enter your
            email below to secure your spot.
          </p>
        </FadeIn>

        <FadeIn delay={0.15}>
          {submitted ? (
            <div className="mt-8 rounded-xl bg-white/10 p-6 backdrop-blur-sm">
              <p className="text-lg font-semibold text-white">
                You&apos;re on the list! 🎉
              </p>
              <p className="mt-2 text-sm text-white/80">
                We&apos;ll notify you as soon as the app is ready.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <div className="flex-1">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  required
                  className="!bg-white/10 !text-white !placeholder-white/50 !border-white/20 focus:!border-white focus:!ring-white/30"
                />
              </div>
              <Button type="submit" variant="secondary" size="md">
                Join Waitlist
              </Button>
            </form>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
