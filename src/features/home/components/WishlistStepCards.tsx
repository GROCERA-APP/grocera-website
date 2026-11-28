"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Add01Icon,
  ArrowDown01Icon,
  Delete02Icon,
  MinusSignCircleIcon,
  PlusSignCircleIcon,
} from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/Icon";
import { GroceraEmblem } from "@/components/ui/GroceraEmblem";
import { cn } from "@/lib/cn";
import type { WishlistStepData } from "../data/home-data";

interface WishlistStepCardsProps {
  steps: WishlistStepData[];
  className?: string;
}

interface WishlistItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
}

const DEFAULT_ITEMS: WishlistItem[] = [
  { id: "rice", name: "Rice", quantity: 1, unit: "bags" },
  { id: "tomatoes", name: "Tomatoes", quantity: 8, unit: "kg" },
  { id: "oil", name: "Vegetable oil", quantity: 5, unit: "litres" },
];

const UNITS = ["Pieces", "Kg", "Bags", "Litres"];

function WishlistFormPreview({
  wishlistName,
  onWishlistNameChange,
  onAddItem,
  addedCount,
}: {
  wishlistName: string;
  onWishlistNameChange: (value: string) => void;
  onAddItem: (item: Omit<WishlistItem, "id">) => void;
  addedCount: number;
}) {
  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [unit, setUnit] = useState("Pieces");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = itemName.trim();
    if (!trimmed) return;
    onAddItem({
      name: trimmed,
      quantity,
      unit: unit.toLowerCase(),
    });
    setItemName("");
    setQuantity(1);
  };

  return (
    <form
      onSubmit={handleAdd}
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-[330px] rounded-2xl bg-white p-5 shadow-[0_8px_30px_rgba(0,0,0,0.06)] sm:p-6"
    >
      <div className="space-y-3.5">
        <div>
          <label className="mb-1.5 block text-[11px] font-medium text-neutral-700">
            Wishlist name
          </label>
          <input
            type="text"
            value={wishlistName}
            onChange={(e) => onWishlistNameChange(e.target.value)}
            placeholder="e.g. My Grocery Wishlist"
            className="h-9 w-full rounded-lg border border-neutral-200 bg-white px-3 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-brand-lime focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[11px] font-medium text-neutral-700">
            Item name
          </label>
          <input
            type="text"
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            placeholder="e.g. Yam, Milk, Rice..."
            className="h-9 w-full rounded-lg border border-neutral-200 bg-white px-3 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-brand-lime focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1.5 block text-[11px] font-medium text-neutral-700">
              Quantity
            </label>
            <div className="flex h-9 items-center justify-between rounded-lg border border-neutral-200 px-2.5">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="text-neutral-400 transition-colors hover:text-neutral-700"
              >
                <Icon icon={MinusSignCircleIcon} size={16} />
              </button>
              <span className="text-xs font-medium text-neutral-900">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="text-neutral-400 transition-colors hover:text-neutral-700"
              >
                <Icon icon={PlusSignCircleIcon} size={16} />
              </button>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-[11px] font-medium text-neutral-700">
              Unit
            </label>
            <div className="relative">
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                aria-label="Unit"
                className="h-9 w-full appearance-none rounded-lg border border-neutral-200 bg-white pl-3 pr-8 text-xs font-medium text-neutral-800 focus:border-brand-lime focus:outline-none"
              >
                {UNITS.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
              <Icon
                icon={ArrowDown01Icon}
                size={14}
                className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-500"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="mt-1 flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-brand-lime text-xs font-semibold text-white transition-colors hover:bg-brand-lime-hover"
        >
          <Icon icon={Add01Icon} size={14} />
          {addedCount > 0 ? `Add Item (${addedCount} added)` : "Add Item"}
        </button>
      </div>
    </form>
  );
}

function OrganiseListPreview({
  items,
  onUpdateQty,
  onDeleteItem,
  onClearAll,
  onPreviewWishlist,
}: {
  items: WishlistItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onDeleteItem: (id: string) => void;
  onClearAll: () => void;
  onPreviewWishlist: () => void;
}) {
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-[340px] rounded-2xl bg-white p-5 shadow-[0_8px_30px_rgba(0,0,0,0.06)] sm:p-6"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-neutral-700">
          Your items ({items.length})
        </span>
        <button
          type="button"
          onClick={onClearAll}
          className="text-[11px] font-normal text-neutral-600 transition-colors hover:text-red-500"
        >
          Clear all
        </button>
      </div>

      <ul className="mt-4 max-h-[152px] space-y-3 overflow-y-auto pr-0.5">
        {items.length === 0 ? (
          <li className="py-6 text-center text-xs text-neutral-400">
            No items yet. Add items in step 01.
          </li>
        ) : (
          items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-neutral-900">
                  {item.name}
                </p>
                <p className="text-[11px] text-neutral-400">{item.unit}</p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => onUpdateQty(item.id, -1)}
                  aria-label={`Decrease ${item.name} quantity`}
                  className="flex h-6 w-6 items-center justify-center rounded-full border border-neutral-200 text-xs text-neutral-400 transition-colors hover:border-neutral-300 hover:text-neutral-700"
                >
                  –
                </button>
                <span className="w-5 text-center text-xs font-medium text-neutral-900">
                  {item.quantity}
                </span>
                <button
                  type="button"
                  onClick={() => onUpdateQty(item.id, 1)}
                  aria-label={`Increase ${item.name} quantity`}
                  className="flex h-6 w-6 items-center justify-center rounded-full border border-neutral-200 text-xs text-neutral-600 transition-colors hover:border-neutral-300 hover:text-neutral-900"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteItem(item.id)}
                  aria-label={`Remove ${item.name}`}
                  className="ml-1 text-red-500 transition-colors hover:text-red-600"
                >
                  <Icon icon={Delete02Icon} size={15} />
                </button>
              </div>
            </li>
          ))
        )}
      </ul>

      <button
        type="button"
        onClick={onPreviewWishlist}
        className="mt-5 flex h-9 w-full items-center justify-center rounded-lg bg-brand-lime text-xs font-semibold text-white transition-colors hover:bg-brand-lime-hover"
      >
        Preview wishlist
      </button>

      <p className="mt-2.5 text-center text-[10px] text-neutral-400">
        Try adding items and adjusting quantities above.
      </p>
    </div>
  );
}

function CheckoutPreview({
  wishlistName,
  items,
}: {
  wishlistName: string;
  items: WishlistItem[];
}) {
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="relative w-full max-w-[340px] overflow-hidden rounded-2xl bg-white p-5 shadow-[0_8px_30px_rgba(0,0,0,0.06)] sm:p-6"
    >
      <GroceraEmblem className="pointer-events-none absolute left-1/2 top-1/2 h-36 w-auto -translate-x-1/2 -translate-y-1/2 opacity-[0.12] select-none" />

      <div className="relative z-10">
        <h4 className="truncate font-sans text-lg font-normal tracking-[-0.03em] text-neutral-900 sm:text-xl">
          {wishlistName.trim() || "My Grocery Wishlist"}
        </h4>

        <div className="mt-3 border-t border-neutral-100 pt-3">
          <p className="text-[11px] font-normal text-neutral-500">
            My grocery essentials
          </p>

          <ul className="mt-3 max-h-[120px] space-y-2.5 overflow-y-auto text-xs">
            {items.length === 0 ? (
              <li className="py-3 text-center text-neutral-400">
                No items in wishlist yet.
              </li>
            ) : (
              items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-2"
                >
                  <span className="truncate text-neutral-900">{item.name}</span>
                  <span className="shrink-0 text-neutral-700">
                    {item.quantity} {item.unit}
                  </span>
                </li>
              ))
            )}
          </ul>
        </div>

        <div className="mt-4 border-t border-neutral-100 pt-3 text-center">
          <p className="text-[10px] text-neutral-400">
            Made with GROCERA &middot; Your groceries, made easier.
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive 3-step horizontal accordion card component for the Grocery Wishlist section.
 */
export function WishlistStepCards({
  steps,
  className,
}: WishlistStepCardsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [wishlistName, setWishlistName] = useState("");
  const [items, setItems] = useState<WishlistItem[]>(DEFAULT_ITEMS);
  const [addedCount, setAddedCount] = useState(0);

  const handleAddItem = (newItem: Omit<WishlistItem, "id">) => {
    setItems((prev) => [
      ...prev,
      { ...newItem, id: `${Date.now()}-${prev.length}` },
    ]);
    setAddedCount((c) => c + 1);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const handleDeleteItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearAll = () => {
    setItems([]);
  };

  return (
    <div
      className={cn(
        "flex flex-col gap-4 lg:flex-row lg:items-stretch",
        className
      )}
    >
      {steps.map((step, index) => {
        const isActive = index === activeIndex;

        return (
          <motion.div
            key={step.id}
            layout
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setActiveIndex(index)}
            role="button"
            tabIndex={0}
            aria-expanded={isActive}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveIndex(index);
              }
            }}
            className={cn(
              "flex cursor-pointer flex-col overflow-hidden bg-white text-left transition-shadow",
              isActive
                ? "lg:flex-[1_1_0%]"
                : "lg:w-[140px] lg:shrink-0 hover:brightness-[0.98]"
            )}
          >
            {/* Top pastel illustration area */}
            <div
              style={{ backgroundColor: step.pastelBg }}
              className={cn(
                "flex w-full items-center justify-center overflow-hidden transition-all duration-300",
                isActive
                  ? "h-[350px] p-6 sm:h-[385px] sm:p-8"
                  : "h-[72px] lg:h-[385px]"
              )}
            >
              {isActive &&
                (step.id === "add-groceries" ? (
                  <WishlistFormPreview
                    wishlistName={wishlistName}
                    onWishlistNameChange={setWishlistName}
                    onAddItem={handleAddItem}
                    addedCount={addedCount}
                  />
                ) : step.id === "organize-share" ? (
                  <OrganiseListPreview
                    items={items}
                    onUpdateQty={handleUpdateQty}
                    onDeleteItem={handleDeleteItem}
                    onClearAll={handleClearAll}
                    onPreviewWishlist={() => setActiveIndex(2)}
                  />
                ) : (
                  <CheckoutPreview wishlistName={wishlistName} items={items} />
                ))}
            </div>

            {/* Bottom white label bar */}
            <div
              className={cn(
                "flex bg-white transition-all",
                isActive
                  ? "min-h-[116px] flex-col justify-center px-6 py-6 sm:min-h-[128px] sm:px-8"
                  : "min-h-[72px] items-center justify-center px-4 py-4 lg:min-h-[128px]"
              )}
            >
              {isActive ? (
                <div>
                  <h3 className="font-sans text-xl font-normal tracking-[-0.04em] text-neutral-900 sm:text-2xl">
                    <span className="mr-1.5 text-neutral-400">
                      {step.number}.
                    </span>
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-500 sm:text-sm">
                    {step.description}
                  </p>
                </div>
              ) : (
                <span className="font-sans text-2xl font-normal tracking-[-0.04em] text-neutral-400 sm:text-[28px]">
                  {step.number}
                </span>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
