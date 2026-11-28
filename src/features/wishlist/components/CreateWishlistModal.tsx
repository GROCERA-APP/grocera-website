"use client";

import { useState, useRef, useCallback, useId, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { WishlistPreview } from "./WishlistPreview";
import {
  WISHLIST_UNITS,
  unitAbbr,
  type WishlistItem,
} from "../utils/wishlist-utils";

/* ------------------------------------------------------------------ */
/*  Quantity Steppers                                                  */
/* ------------------------------------------------------------------ */

function StepperButton({
  direction,
  disabled,
  onClick,
  ariaLabel,
}: {
  direction: "minus" | "plus";
  disabled?: boolean;
  onClick: () => void;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={onClick}
      className="flex h-6 w-6 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 transition hover:border-neutral-400 hover:text-neutral-800 disabled:cursor-not-allowed disabled:opacity-35"
    >
      {direction === "minus" ? (
        <svg width="10" height="2" viewBox="0 0 12 2" fill="none" aria-hidden>
          <path d="M1 1h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ) : (
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden>
          <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Modal                                                         */
/* ------------------------------------------------------------------ */

interface Props {
  onClose: () => void;
}

type Screen = "create" | "preview";

export function CreateWishlistModal({ onClose }: Props) {
  const uid = useId();
  const backdropRef = useRef<HTMLDivElement>(null);
  const unitRef = useRef<HTMLDivElement>(null);

  const [wishlistName, setWishlistName] = useState("");
  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [unit, setUnit] = useState<string>("Pieces");
  const [unitOpen, setUnitOpen] = useState(false);
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [screen, setScreen] = useState<Screen>("create");

  /* Escape key & body scroll lock */
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (unitOpen) {
          setUnitOpen(false);
        } else {
          onClose();
        }
      }
    };
    const handleOutsideClick = (e: MouseEvent) => {
      if (unitRef.current && !unitRef.current.contains(e.target as Node)) {
        setUnitOpen(false);
      }
    };

    document.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [onClose, unitOpen]);

  const addItem = useCallback(() => {
    const trimmed = itemName.trim();
    if (!trimmed) return;
    setItems((prev) => [
      ...prev,
      { id: `${Date.now()}-${Math.random()}`, name: trimmed, quantity, unit },
    ]);
    setItemName("");
    setQuantity(1);
    setUnit("Pieces");
  }, [itemName, quantity, unit]);

  const updateQty = (id: string, q: number) =>
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, quantity: Math.max(1, q) } : it))
    );

  const removeItem = (id: string) =>
    setItems((prev) => prev.filter((it) => it.id !== id));

  const clearAll = () => setItems([]);

  const handleItemKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addItem();
    }
  };

  const handleBackdrop = (e: React.MouseEvent) => {
    if (e.target === backdropRef.current) onClose();
  };

  const canPreview = items.length > 0;

  return (
    <div
      ref={backdropRef}
      onClick={handleBackdrop}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 px-0 pt-6 pb-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${uid}-title`}
    >
      <AnimatePresence mode="wait">
        {screen === "create" ? (
          <motion.div
            key="create"
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-full w-full max-w-[660px] overflow-y-auto overscroll-contain rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-3.5 right-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-full text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-700 sm:top-6 sm:right-6"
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

            <div className="p-4 pb-6 sm:p-10">
              {/* Heading */}
              <h2
                id={`${uid}-title`}
                className="pr-9 font-sans text-[22px] font-normal leading-snug tracking-[-0.04em] text-neutral-900 sm:text-[32px] sm:leading-tight"
              >
                What&apos;s on your grocery list?
              </h2>
              <p className="mt-1.5 text-[13px] leading-relaxed text-neutral-600 sm:text-sm">
                Add the groceries you need, set your quantities, and create a list you can share with anyone.
              </p>

              {/* Wishlist name */}
              <div className="mt-5 sm:mt-6">
                <label
                  htmlFor={`${uid}-wname`}
                  className="mb-1.5 block text-xs font-medium text-neutral-700"
                >
                  Wishlist name
                </label>
                <input
                  id={`${uid}-wname`}
                  type="text"
                  value={wishlistName}
                  onChange={(e) => setWishlistName(e.target.value)}
                  placeholder="e.g. My Grocery Wishlist"
                  className="h-11 w-full rounded-[10px] border border-neutral-200 bg-white px-3.5 text-base text-neutral-900 placeholder:text-neutral-400 focus:border-brand-lime focus:outline-none focus:ring-2 focus:ring-brand-lime/15 sm:px-4 sm:text-sm"
                />
              </div>

              <hr className="my-5 border-neutral-200 sm:my-6" />

              {/* Item name */}
              <div className="mb-3.5 sm:mb-4">
                <label
                  htmlFor={`${uid}-iname`}
                  className="mb-1.5 block text-xs font-medium text-neutral-700"
                >
                  Item name
                </label>
                <input
                  id={`${uid}-iname`}
                  type="text"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  onKeyDown={handleItemKeyDown}
                  placeholder="e.g. Yam, Milk, Rice..."
                  className="h-11 w-full rounded-[10px] border border-neutral-200 bg-white px-3.5 text-base text-neutral-900 placeholder:text-neutral-400 focus:border-brand-lime focus:outline-none focus:ring-2 focus:ring-brand-lime/15 sm:px-4 sm:text-sm"
                />
              </div>

              {/* Quantity + Unit row */}
              <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2">
                {/* Quantity */}
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-neutral-700">
                    Quantity
                  </label>
                  <div className="flex h-11 items-center justify-between rounded-[10px] border border-neutral-200 bg-white px-3">
                    <StepperButton
                      direction="minus"
                      disabled={quantity <= 1}
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      ariaLabel="Decrease quantity"
                    />
                    <span className="min-w-[2ch] text-center text-sm font-medium text-neutral-900 select-none">
                      {quantity}
                    </span>
                    <StepperButton
                      direction="plus"
                      onClick={() => setQuantity((q) => q + 1)}
                      ariaLabel="Increase quantity"
                    />
                  </div>
                </div>

                {/* Unit */}
                <div ref={unitRef} className="relative">
                  <label className="mb-1.5 block text-xs font-medium text-neutral-700">
                    Unit
                  </label>
                  <button
                    type="button"
                    onClick={() => setUnitOpen((o) => !o)}
                    aria-expanded={unitOpen}
                    aria-haspopup="listbox"
                    className="flex h-11 w-full items-center justify-between gap-2 rounded-[10px] border border-neutral-200 bg-white px-3.5 text-sm text-neutral-900 transition hover:border-neutral-300 sm:px-4"
                  >
                    <span className="truncate">{unit}</span>
                    <motion.svg
                      animate={{ rotate: unitOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="shrink-0"
                      aria-hidden
                    >
                      <path
                        d="M4 6l4 4 4-4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </motion.svg>
                  </button>

                  <AnimatePresence>
                    {unitOpen && (
                      <motion.ul
                        initial={{ opacity: 0, y: 6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.98 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 max-h-52 overflow-y-auto overscroll-contain rounded-xl border border-neutral-200 bg-white py-1.5 shadow-xl sm:max-h-64"
                        role="listbox"
                        aria-label="Select unit"
                      >
                        {WISHLIST_UNITS.map((u) => (
                          <li key={u} role="option" aria-selected={unit === u}>
                            <button
                              type="button"
                              onClick={() => {
                                setUnit(u);
                                setUnitOpen(false);
                              }}
                              className={`w-full px-4 py-2.5 text-left text-sm transition hover:bg-neutral-50 ${
                                unit === u
                                  ? "font-medium text-brand-lime"
                                  : "font-normal text-neutral-900"
                              }`}
                            >
                              {u}
                            </button>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Add item button */}
              <button
                type="button"
                onClick={addItem}
                disabled={!itemName.trim()}
                className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-[8px] bg-brand-lime px-5 text-sm font-medium text-white transition hover:bg-brand-lime-hover disabled:cursor-not-allowed disabled:opacity-50 sm:mt-5 sm:w-auto"
              >
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden>
                  <path
                    d="M7 1v12M1 7h12"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                </svg>
                Add Item
              </button>

              {/* Items list */}
              {items.length > 0 && (
                <div className="mt-5 sm:mt-6">
                  <hr className="mb-4 border-neutral-200 sm:mb-5" />

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-neutral-700">
                      Your items ({items.length})
                    </span>
                    <button
                      type="button"
                      onClick={clearAll}
                      className="text-xs font-normal text-neutral-500 transition hover:text-red-500"
                    >
                      Clear all
                    </button>
                  </div>

                  <ul className="mt-2.5 space-y-1 sm:mt-3">
                    <AnimatePresence initial={false}>
                      {items.map((it) => (
                        <motion.li
                          key={it.id}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.18 }}
                          className="flex items-center justify-between gap-2 py-2 sm:gap-3"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[13px] font-medium text-neutral-900 sm:text-sm">
                              {it.name}
                            </p>
                            <p className="text-[11px] text-neutral-400 sm:text-xs">
                              {unitAbbr(it.unit)}
                            </p>
                          </div>

                          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
                            <StepperButton
                              direction="minus"
                              disabled={it.quantity <= 1}
                              onClick={() => updateQty(it.id, it.quantity - 1)}
                              ariaLabel={`Decrease ${it.name} quantity`}
                            />
                            <span className="min-w-[1.5ch] text-center text-[13px] font-medium text-neutral-900 select-none sm:min-w-[2ch] sm:text-sm">
                              {it.quantity}
                            </span>
                            <StepperButton
                              direction="plus"
                              onClick={() => updateQty(it.id, it.quantity + 1)}
                              ariaLabel={`Increase ${it.name} quantity`}
                            />
                            <button
                              type="button"
                              onClick={() => removeItem(it.id)}
                              aria-label={`Remove ${it.name}`}
                              className="ml-0.5 flex h-7 w-7 items-center justify-center rounded-full text-red-500 transition hover:bg-red-50 hover:text-red-600 sm:ml-1"
                            >
                              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
                                <path
                                  d="M3 6h18M19 6l-1 14H6L5 6M10 11v6M14 11v6M9 6V4h6v2"
                                  stroke="currentColor"
                                  strokeWidth="1.75"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </button>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                </div>
              )}

              {/* Preview button */}
              <div className="mt-5 sm:mt-6">
                <button
                  type="button"
                  onClick={() => canPreview && setScreen("preview")}
                  disabled={!canPreview}
                  className="h-11 w-full rounded-[8px] bg-brand-lime text-sm font-semibold text-white transition hover:bg-brand-lime-hover disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Preview wishlist
                </button>
                <p className="mt-2.5 text-center text-[11px] text-neutral-400 sm:text-xs">
                  Try adding items and adjusting quantities above.
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, x: 32, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -32, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-full w-full max-w-[660px]"
            onClick={(e) => e.stopPropagation()}
          >
            <WishlistPreview
              name={wishlistName.trim() || "My Grocery Wishlist"}
              items={items}
              onBack={() => setScreen("create")}
              onClose={onClose}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
