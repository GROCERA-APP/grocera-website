"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@/lib/cn";

interface IconProps {
  icon: React.ComponentProps<typeof HugeiconsIcon>["icon"];
  size?: number;
  className?: string;
  strokeWidth?: number;
}

/**
 * Wrapper around HugeiconsIcon for consistent sizing and styling.
 */
export function Icon({ icon, size = 24, className, strokeWidth }: IconProps) {
  return (
    <HugeiconsIcon
      icon={icon}
      size={size}
      className={cn("shrink-0", className)}
      strokeWidth={strokeWidth}
    />
  );
}
