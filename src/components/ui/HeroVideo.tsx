"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

interface HeroVideoProps {
  src: string;
  webmSrc?: string;
  poster: string;
  alt: string;
  /** CSS object-position, e.g. "center" or "50% 30%" */
  objectPosition?: string;
  className?: string;
}

export function HeroVideo({
  src,
  webmSrc,
  poster,
  alt,
  objectPosition = "center",
  className,
}: HeroVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ref.current?.pause();
    }
  }, []);

  return (
    <video
      ref={ref}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={poster}
      aria-label={alt}
      style={{ objectPosition }}
      className={cn("absolute inset-0 h-full w-full object-cover", className)}
    >
      {webmSrc && <source src={webmSrc} type="video/webm" />}
      <source src={src} type="video/mp4" />
    </video>
  );
}
