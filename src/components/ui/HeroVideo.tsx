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

export function HeroVideo({
  src,
  webmSrc,
  poster,
  alt,
  objectPosition = "center",
  className,
}: HeroVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const stopVideo = useCallback(() => {
    const video = ref.current;
    if (!video) return;
    video.pause();
    video.muted = true;
    setIsPlaying(false);
  }, []);

  const togglePlayback = useCallback(() => {
    const video = ref.current;
    if (!video) return;

    if (video.paused || video.ended) {
      // Stop any other video on the site
      document.querySelectorAll("video").forEach((vid) => {
        if (vid !== video) {
          vid.pause();
          vid.muted = true;
        }
      });

      video.muted = false;
      video.defaultMuted = false;

      if (video.readyState === 0) {
        video.load();
      }

      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      stopVideo();
    }
  }, [stopVideo]);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const currentUrl = window.location.pathname + window.location.search;

    // 1. Intercept browser history changes (Next.js <Link> uses history.pushState)
    const origPushState = window.history.pushState.bind(window.history);
    const origReplaceState = window.history.replaceState.bind(window.history);

    const checkRouteChange = () => {
      const nextUrl = window.location.pathname + window.location.search;
      if (nextUrl !== currentUrl) {
        stopVideo();
      }
    };

    window.history.pushState = function (...args) {
      origPushState(...args);
      checkRouteChange();
    };

    window.history.replaceState = function (...args) {
      origReplaceState(...args);
      checkRouteChange();
    };

    // 2. Also pause immediately when any navigation link (<a>) is clicked
    const handleDocumentClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest("a");
      if (anchor && anchor.href && !anchor.href.includes("#")) {
        stopVideo();
      }
    };

    // 3. Pause on browser back/forward button or tab switch
    const handleVisibilityChange = () => {
      if (document.hidden) stopVideo();
    };

    window.addEventListener("popstate", checkRouteChange);
    document.addEventListener("click", handleDocumentClick, true);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.history.pushState = origPushState;
      window.history.replaceState = origReplaceState;
      window.removeEventListener("popstate", checkRouteChange);
      document.removeEventListener("click", handleDocumentClick, true);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      stopVideo();
    };
  }, [stopVideo]);

  return (
    <div className="group relative h-full w-full">
      <video
        ref={ref}
        src={webmSrc ? undefined : src}
        loop
        playsInline
        preload="metadata"
        poster={poster}
        aria-label={alt}
        onClick={togglePlayback}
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

      {/* Centered Play button (shown whenever paused) */}
      {!isPlaying && (
        <button
          type="button"
          onClick={togglePlayback}
          aria-label="Play video"
          className="absolute inset-0 z-10 flex h-full w-full cursor-pointer items-center justify-center bg-black/15 transition-colors hover:bg-black/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-inset"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-[#1B5546] shadow-xl backdrop-blur-md transition-transform duration-200 hover:scale-105 active:scale-95 sm:h-16 sm:w-16">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-6 w-6 sm:h-7 sm:w-7"
            >
              <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}