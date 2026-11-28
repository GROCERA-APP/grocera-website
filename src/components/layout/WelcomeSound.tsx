"use client";

import { useEffect, useRef } from "react";

/**
 * Plays a pleasant 3-note welcome chime using the Web Audio API
 * on the user's first interaction with the page (click, touch, or scroll).
 * Browsers block autoplay audio, so we wait for a user gesture.
 */
export function WelcomeSound() {
  const hasPlayed = useRef(false);

  useEffect(() => {
    // Skip if already played this session
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("grocera-welcomed") === "1") return;

    function playWelcomeChime() {
      if (hasPlayed.current) return;
      hasPlayed.current = true;
      sessionStorage.setItem("grocera-welcomed", "1");

      // Remove listeners immediately
      window.removeEventListener("click", playWelcomeChime);
      window.removeEventListener("touchstart", playWelcomeChime);
      window.removeEventListener("scroll", playWelcomeChime);
      window.removeEventListener("keydown", playWelcomeChime);

      try {
        const ctx = new AudioContext();
        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(0.12, ctx.currentTime);
        masterGain.connect(ctx.destination);

        // Pleasant 3-note ascending chime: C5 → E5 → G5
        const notes = [523.25, 659.25, 783.99];
        const noteLength = 0.18;

        notes.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const noteGain = ctx.createGain();

          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, ctx.currentTime + i * noteLength);

          const start = ctx.currentTime + i * noteLength;
          const end = start + noteLength * 2;

          noteGain.gain.setValueAtTime(0, start);
          noteGain.gain.linearRampToValueAtTime(0.6, start + 0.02);
          noteGain.gain.exponentialRampToValueAtTime(0.001, end);

          osc.connect(noteGain).connect(masterGain);
          osc.start(start);
          osc.stop(end);
        });

        // Use Web Speech API for "Welcome to Grocera" after the chime
        const totalChimeTime = notes.length * noteLength * 1000 + 200;
        setTimeout(() => {
          try {
            if ("speechSynthesis" in window) {
              const utterance = new SpeechSynthesisUtterance(
                "Welcome to Grocera"
              );
              utterance.rate = 0.95;
              utterance.pitch = 1.1;
              utterance.volume = 0.7;

              // Pick a natural-sounding English voice if available
              const voices = speechSynthesis.getVoices();
              const preferred = voices.find(
                (v) =>
                  v.lang.startsWith("en") &&
                  (v.name.includes("Google") ||
                    v.name.includes("Samantha") ||
                    v.name.includes("Daniel") ||
                    v.name.includes("Natural"))
              );
              if (preferred) utterance.voice = preferred;

              speechSynthesis.speak(utterance);
            }
          } catch {
            /* silent fallback */
          }
        }, totalChimeTime);
      } catch {
        /* AudioContext not available — silent fallback */
      }
    }

    window.addEventListener("click", playWelcomeChime, { once: true });
    window.addEventListener("touchstart", playWelcomeChime, { once: true });
    window.addEventListener("scroll", playWelcomeChime, { once: true });
    window.addEventListener("keydown", playWelcomeChime, { once: true });

    return () => {
      window.removeEventListener("click", playWelcomeChime);
      window.removeEventListener("touchstart", playWelcomeChime);
      window.removeEventListener("scroll", playWelcomeChime);
      window.removeEventListener("keydown", playWelcomeChime);
    };
  }, []);

  return null;
}
