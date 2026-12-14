"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/Button";
import { DownloadTrayIcon } from "@/components/ui/DownloadTrayIcon";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

const navLinks = [
  { label: "About Us", href: "/about" },
  { label: "Vendors", href: "/vendors" },
  { label: "Riders", href: "/riders" },
];

const mobileNavLinks = [...navLinks, { label: "Contact Us", href: "/contact" }];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isAbout = pathname === "/about";
  const isVendors = pathname === "/vendors";
  const isRiders = pathname === "/riders";
  const isWishlist = pathname === "/wishlist";
  const isLegal =
    pathname === "/terms-of-use" ||
    pathname === "/privacy-policy" ||
    pathname === "/account-deletion";
  const isOverlay = isHome || isLegal || isVendors || isRiders;

  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "z-40 w-full transition-colors",
          isOverlay
            ? "absolute inset-x-0 top-0 bg-transparent pt-6 sm:pt-7"
            : "sticky top-0 bg-[#F9F9F9]/90 py-5 backdrop-blur-md sm:py-6",
        )}
      >
        <nav className="mx-auto flex h-10 max-w-[1072px] items-center justify-between px-4">
          {/* Logo (121x40) */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex shrink-0 items-center"
          >
            <Image
              src={
                isAbout || isVendors || isRiders || isWishlist
                  ? "/grocera_logo2.png"
                  : "/grocera_logo.png"
              }
              alt="Grocera home"
              width={363}
              height={120}
              className="h-10 w-auto"
              priority
            />
          </Link>

          {/* Center pill nav links (rounded-[12px], h-10) */}
          <ul
            className={cn(
              "hidden h-12 items-center gap-1 rounded-[12px] px-1.5 backdrop-blur-[6px] md:flex",
              isHome
                ? "border border-white/10 bg-black/10 px-3"
                : "border border-black/5 bg-black/[0.06]",
            )}
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "block rounded-[8px] px-4 py-1.5 text-sm font-medium transition-colors",
                      isHome
                        ? cn(
                            "text-white/90 hover:bg-white/10 hover:text-white",
                            isActive && "bg-white/15 text-white",
                          )
                        : cn(
                            "text-neutral-600 hover:bg-black/5 hover:text-neutral-900",
                            isActive &&
                              "bg-neutral-900 text-white hover:bg-neutral-900 hover:text-white",
                          ),
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right CTA (146x40, rx=12, #52A611) */}
          <div className="hidden md:block">
            <Button
              size="sm"
              className="h-10 rounded-[12px] bg-brand-lime px-4 text-sm font-semibold text-white hover:bg-brand-lime-hover focus-visible:ring-brand-lime"
              asChild
            >
              {isVendors ? (
                <a
                  href="https://vendor.mygrocera.com/register"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Started
                </a>
              ) : (
                <Link href="/wishlist">
                  <DownloadTrayIcon />
                  Get the App
                </Link>
              )}
            </Button>
          </div>

          {/* Mobile hamburger button */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-[12px] border transition-colors md:hidden",
              isHome
                ? "border-white/15 bg-black/15 text-white hover:bg-white/15"
                : "border-black/8 bg-white/85 text-neutral-800 shadow-2xs hover:bg-neutral-100",
            )}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          >
            <div className="flex h-4 w-5 flex-col items-end justify-center gap-[5px]">
              <span className="block h-[1.75px] w-5 rounded-full bg-current" />
              <span className="block h-[1.75px] w-3.5 rounded-full bg-current" />
              <span className="block h-[1.75px] w-5 rounded-full bg-current" />
            </div>
          </button>
        </nav>
      </header>

      {/* Spacious full-screen mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto px-5 py-6 md:hidden",
              isHome
                ? "bg-brand-primary text-white"
                : "bg-white text-neutral-900",
            )}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div>
              {/* Drawer top bar */}
              <div className="flex h-10 items-center justify-between">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex shrink-0 items-center"
                >
                  <Image
                    src={
                      isAbout || isVendors || isRiders || isWishlist
                        ? "/grocera_logo2.png"
                        : "/grocera_logo.png"
                    }
                    alt="Grocera home"
                    width={363}
                    height={120}
                    className="h-10 w-auto"
                    priority
                  />
                </Link>

                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className={cn(
                    "inline-flex h-10 w-10 items-center justify-center rounded-[12px] border transition-colors",
                    isHome
                      ? "border-white/15 bg-black/15 text-white hover:bg-white/15"
                      : "border-neutral-200 bg-neutral-50 text-neutral-800 hover:bg-neutral-100",
                  )}
                >
                  <Icon icon={Cancel01Icon} size={20} />
                </button>
              </div>

              {/* Primary nav links */}
              <nav className="mt-8 space-y-2">
                {mobileNavLinks.map((link, index) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * index, duration: 0.22 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex items-center justify-between rounded-2xl px-4 py-4 text-xl font-normal tracking-[-0.03em] transition-colors",
                          isHome
                            ? cn(
                                "text-white/90 hover:bg-white/10 hover:text-white",
                                isActive &&
                                  "bg-white/15 font-medium text-white",
                              )
                            : cn(
                                "text-neutral-800 hover:bg-neutral-100 hover:text-neutral-900",
                                isActive &&
                                  "bg-brand-light font-medium text-brand-primary",
                              ),
                        )}
                      >
                        <span>{link.label}</span>
                        <Icon
                          icon={ArrowRight01Icon}
                          size={20}
                          className={cn(
                            isHome ? "text-white/50" : "text-neutral-400",
                          )}
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
            </div>

            {/* Bottom CTA & legal links */}
            <div
              className={cn(
                "mt-8 border-t pt-6",
                isHome ? "border-white/15" : "border-neutral-200",
              )}
            >
              <Button
                size="md"
                fullWidth
                className="h-12 rounded-xl bg-brand-lime text-[15px] font-semibold text-white shadow-sm hover:bg-brand-lime-hover"
                asChild
              >
                {isVendors ? (
                  <a
                    href="https://vendor.mygrocera.com/register"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                  >
                    Get Started
                  </a>
                ) : (
                  <Link href="/wishlist" onClick={() => setMobileOpen(false)}>
                    <DownloadTrayIcon />
                    Get the App
                  </Link>
                )}
              </Button>

              <div
                className={cn(
                  "mt-4 flex items-center justify-center gap-4 text-xs",
                  isHome ? "text-white/60" : "text-neutral-400",
                )}
              >
                <Link
                  href="/terms-of-use"
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "transition-colors",
                    isHome ? "hover:text-white" : "hover:text-neutral-700",
                  )}
                >
                  Terms of Use
                </Link>
                <span aria-hidden="true">&middot;</span>
                <Link
                  href="/privacy-policy"
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "transition-colors",
                    isHome ? "hover:text-white" : "hover:text-neutral-700",
                  )}
                >
                  Privacy Policy
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
