"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

export function VideoReveal({
  stage,
  src = "/Flowers.mp4",
  onFullscreenClick,
}: {
  stage: "closed" | "opening" | "revealed" | "fullscreen";
  src?: string;
  onFullscreenClick: () => void;
}) {
  const showInEnvelope = stage === "opening" || stage === "revealed";
  const showFullscreen = stage === "fullscreen";
  const vidRef = useRef<HTMLVideoElement | null>(null);
  const [paused, setPaused] = useState(false);

  const togglePause = useCallback(() => {
    const v = vidRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  }, []);

  useEffect(() => {
    if (!showFullscreen) return;
    setPaused(false);
    const v = vidRef.current;
    if (!v) return;
    // Ensure autoplay kicks in after the fullscreen morph.
    void v.play();
  }, [showFullscreen]);

  return (
    <>
      <AnimatePresence>
        {showInEnvelope ? (
          <motion.div
            key="in-envelope"
            className="absolute inset-x-0 bottom-0 top-[56px] z-10 px-10 pb-10"
            initial={{ y: 34, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 26, opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
          >
            <motion.div
              layoutId="wedding-video"
              className="relative h-full overflow-hidden rounded-[18px] border border-white/60 shadow-[var(--shadow-edge)]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,.45), rgba(255,182,193,.18))",
              }}
            >
              <video
                className="h-full w-full object-cover"
                src={src}
                muted
                playsInline
                autoPlay
                loop
                preload="auto"
              />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_420px_at_50%_20%,rgba(255,255,255,.30),rgba(255,255,255,0)_65%)]" />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,.18),rgba(255,105,180,.06)_55%,rgba(52,20,34,.16))]" />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {showFullscreen ? (
          <motion.div
            key="fullscreen"
            className="fixed inset-0 z-[60]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            onClick={togglePause}
          >
            <motion.div
              layoutId="wedding-video"
              className="absolute inset-0"
              transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <video
                ref={vidRef}
                className="h-full w-full object-cover"
                src={src}
                muted
                playsInline
                autoPlay
                loop
                preload="auto"
              />
              {/* Elegant overlay + vignette */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_600px_at_50%_20%,rgba(255,255,255,.22),rgba(255,255,255,0)_60%)]" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(1200px_900px_at_50%_50%,rgba(0,0,0,0),rgba(52,20,34,.28))]" />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,228,225,.08),rgba(0,0,0,0)_35%,rgba(52,20,34,.22))]" />

              <div className="absolute top-6 right-6 z-10">
                <button
                  type="button"
                  className="rounded-full border border-white/45 bg-white/18 px-5 py-2 text-[11px] tracking-[0.28em] text-white/85 backdrop-blur-md transition hover:bg-white/28"
                  onClick={(e) => {
                    e.stopPropagation();
                    onFullscreenClick();
                  }}
                >
                  CLOSE
                </button>
              </div>

              <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/40 bg-white/16 px-5 py-2 text-[11px] tracking-[0.24em] text-white/90 backdrop-blur-md">
                {paused ? "Tap to play" : "Tap to pause"}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

