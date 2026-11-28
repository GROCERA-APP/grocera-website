"use client";

import { useState, useCallback } from "react";
import { GroceraEmblem } from "@/components/ui/GroceraEmblem";
import {
  renderWishlistPngBlob,
  unitAbbr,
  type WishlistItem,
} from "../utils/wishlist-utils";

/* ------------------------------------------------------------------ */
/*  Printable Wishlist Card                                            */
/* ------------------------------------------------------------------ */

function WishlistCard({
  name,
  items,
}: {
  name: string;
  items: WishlistItem[];
}) {
  return (
    <div className="relative overflow-hidden bg-white px-2 py-4 sm:px-6 sm:py-8">
      {/* Subtle Grocera emblem watermark centered behind items */}
      <GroceraEmblem className="pointer-events-none absolute left-1/2 top-1/2 h-32 w-auto -translate-x-1/2 -translate-y-1/2 opacity-[0.09] select-none sm:h-52" />

      <div className="relative z-10">
        <h3 className="break-words font-sans text-xl font-normal tracking-[-0.04em] text-neutral-900 sm:text-[30px]">
          {name}
        </h3>

        <hr className="my-4 border-neutral-200 sm:my-5" />

        <p className="mb-4 text-[13px] font-normal text-neutral-600 sm:mb-5 sm:text-sm">
          My grocery essentials
        </p>

        <ul className="space-y-3 py-1 sm:space-y-4">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-3 sm:gap-4"
            >
              <span className="min-w-0 truncate text-sm font-normal text-neutral-900 sm:text-[15px]">
                {item.name}
              </span>
              <span className="shrink-0 text-sm font-normal text-neutral-800 sm:text-[15px]">
                {item.quantity} {unitAbbr(item.unit)}
              </span>
            </li>
          ))}
        </ul>

        <hr className="mt-6 mb-4 border-neutral-200 sm:mt-8 sm:mb-5" />

        <p className="text-center text-[11px] font-normal text-neutral-400 sm:text-xs">
          Made with GROCERA &middot; Your groceries delivered.
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Preview Screen                                                     */
/* ------------------------------------------------------------------ */

interface Props {
  name: string;
  items: WishlistItem[];
  onBack: () => void;
  onClose: () => void;
}

export function WishlistPreview({ name, items, onBack, onClose }: Props) {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);

  const showStatus = useCallback((msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(null), 2600);
  }, []);

  const downloadPng = useCallback(async () => {
    setDownloading(true);
    try {
      const blob = await renderWishlistPngBlob(name, items);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.download = `${name.replace(/\s+/g, "-").toLowerCase() || "my-grocery-wishlist"}.png`;
      link.href = url;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showStatus("PNG downloaded!");
    } catch {
      showStatus("Could not generate PNG. Please try again.");
    } finally {
      setDownloading(false);
    }
  }, [name, items, showStatus]);

  const share = useCallback(async () => {
    const textBody = `${name}\n\n${items
      .map((it) => `• ${it.name} — ${it.quantity} ${unitAbbr(it.unit)}`)
      .join("\n")}\n\nMade with GROCERA · Your groceries delivered.`;

    try {
      if (navigator.share) {
        const blob = await renderWishlistPngBlob(name, items);
        const file = new File(
          [blob],
          `${name.replace(/\s+/g, "-").toLowerCase() || "wishlist"}.png`,
          { type: "image/png" }
        );
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ title: name, text: textBody, files: [file] });
          return;
        }
        await navigator.share({ title: name, text: textBody });
        return;
      }
      await navigator.clipboard.writeText(textBody);
      showStatus("Wishlist copied to clipboard!");
    } catch {
      // User cancelled share or clipboard blocked — try clipboard fallback
      try {
        await navigator.clipboard.writeText(textBody);
        showStatus("Wishlist copied to clipboard!");
      } catch {
        // Ignore user-cancelled Web Share
      }
    }
  }, [name, items, showStatus]);

  return (
    <div className="relative max-h-full w-full max-w-[660px] overflow-y-auto overscroll-contain rounded-t-2xl bg-white p-4 pb-6 shadow-2xl sm:rounded-2xl sm:p-10">
      {/* Top row: Back + Close */}
      <div className="mb-2 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to editing"
          className="inline-flex h-9 w-11 items-center justify-center rounded-[8px] border border-neutral-200 bg-white text-brand-primary transition hover:bg-neutral-50"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path
              d="M12.5 8H3.5M7 4.5L3.5 8 7 11.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-700"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path
              d="M2 2l12 12M14 2L2 14"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* Printable Preview Card */}
      <WishlistCard name={name} items={items} />

      {/* Action Buttons */}
      <div className="mt-4 grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2 sm:gap-3">
        <button
          type="button"
          onClick={share}
          className="flex h-11 items-center justify-center gap-2 rounded-[8px] border border-brand-primary bg-white px-5 text-sm font-medium text-brand-primary transition hover:bg-brand-light/40"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden>
            <circle cx="18" cy="5" r="3" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="6" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="18" cy="19" r="3" stroke="currentColor" strokeWidth="1.6" />
            <path
              d="M8.59 13.51l6.83 3.98M15.41 6.51L8.59 10.49"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          Share
        </button>

        <button
          type="button"
          onClick={downloadPng}
          disabled={downloading}
          className="flex h-11 items-center justify-center gap-2 rounded-[8px] bg-brand-lime px-5 text-sm font-semibold text-white transition hover:bg-brand-lime-hover disabled:opacity-60"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M12 4v11m0 0l-4-4m4 4l4-4M4 17v2a1 1 0 001 1h14a1 1 0 001-1v-2"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {downloading ? "Exporting..." : "Download PNG"}
        </button>
      </div>

      {statusMessage && (
        <p className="mt-3 text-center text-xs font-medium text-brand-lime">
          {statusMessage}
        </p>
      )}
    </div>
  );
}
