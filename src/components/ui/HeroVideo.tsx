"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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

/**
 * Muted looping background video with reliable React hydration autoplay,
 * reduced-motion support, and an interactive play/pause control.
 */
export function HeroVideo({
  src,
  webmSrc,
  poster,
  alt,
  objectPosition = "center",
  className,
}: HeroVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const userIntentRef = useRef<"play" | "pause" | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const attemptAutoplay = useCallback(() => {
    const video = ref.current;
    if (!video) return;

    if (userIntentRef.current === "pause") return;

    if (
      userIntentRef.current === null &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    // Ensure DOM muted flags are set before calling play() so browsers allow
    // autoplay even when the MP4 contains an audio track or mounts client-side.
    video.defaultMuted = true;
    video.muted = true;

    if (video.paused) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(!video.paused))
          .catch(() => {
            setIsPlaying(false);
          });
      }
    } else {
      setIsPlaying(!video.ended);
    }
  }, []);

  const togglePlayback = useCallback(() => {
    const video = ref.current;
    if (!video) return;

    if (video.paused || video.ended) {
      userIntentRef.current = "play";
      video.defaultMuted = true;
      video.muted = true;
      if (video.readyState === 0) {
        video.load();
      }
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    } else {
      userIntentRef.current = "pause";
      video.pause();
    }
  }, []);

  useEffect(() => {
    userIntentRef.current = null;
    attemptAutoplay();
  }, [src, webmSrc, attemptAutoplay]);

  return (
    <div className="group relative h-full w-full">
      <video
        ref={ref}
        src={webmSrc ? undefined : src}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={poster}
        aria-label={alt}
        onClick={togglePlayback}
        onLoadedData={attemptAutoplay}
        onCanPlay={attemptAutoplay}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        style={{ objectPosition }}
        className={cn(
          "block h-full w-full cursor-pointer object-cover",
          className,
        )}
      >
        {webmSrc && (
          <>
            <source src={webmSrc} type="video/webm" />
            <source src={src} type="video/mp4" />
          </>
        )}
      </video>

      {/* Center Play overlay shown whenever the video is paused */}
      {!isPlaying && (
        <button
          type="button"
          onClick={togglePlayback}
          aria-label="Play video"
          className="absolute inset-0 z-10 flex cursor-pointer items-center justify-center bg-black/15 transition-colors hover:bg-black/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-inset"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-[#1B5546] shadow-xl backdrop-blur-md transition-transform duration-200 hover:scale-105 active:scale-95 sm:h-16 sm:w-16">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-6 w-6 translate-x-0.5 sm:h-7 sm:w-7"
            >
              <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
            </svg>
          </span>
        </button>
      )}

      {/* Corner Play/Pause control button always accessible on the video */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          togglePlayback();
        }}
        aria-label={isPlaying ? "Pause video" : "Play video"}
        aria-pressed={isPlaying}
        className="absolute bottom-3 left-3 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/55 text-white shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:bg-black/75 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:bottom-4 sm:left-4 sm:h-10 sm:w-10"
      >
        {isPlaying ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-4 w-4"
          >
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-4 w-4 translate-x-0.5"
          >
            <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
          </svg>
        )}
      </button>
    </div>
  );
}
