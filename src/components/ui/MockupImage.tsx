import Image from "next/image";
import { cn } from "@/lib/cn";

interface MockupImageProps {
  src: string;
  alt: string;
  /** Width of the mockup, e.g. "324px" or "57%" */
  width: string;
  /** Distance from the top edge (can be negative to crop the top) */
  top?: string;
  /** Distance from the bottom edge (can be negative). Wins over `top`. */
  bottom?: string;
  className?: string;
}

/**
 * Places a transparent phone/screen image inside a `relative` container:
 * centred horizontally, natural proportions, positioned by top or bottom.
 * Export the asset as a transparent PNG/WebP at 2-3x for a sharp result.
 */
export function MockupImage({
  src,
  alt,
  width,
  top,
  bottom,
  className,
}: MockupImageProps) {
  return (
    <div
      className={cn("absolute left-1/2 -translate-x-1/2", className)}
      style={{
        width,
        ...(bottom !== undefined ? { bottom } : { top: top ?? 0 }),
      }}
    >
      <Image
        src={src}
        alt={alt}
        width={600}
        height={1200}
        unoptimized
        className="block h-auto w-full max-w-none"
      />
    </div>
  );
}
