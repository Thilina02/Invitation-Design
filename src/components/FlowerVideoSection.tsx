import { motion } from "framer-motion";
import { useRef, useEffect } from "react";

interface FlowerVideoSectionProps {
  isVisible: boolean;
}

export function FlowerVideoSection({ isVisible }: FlowerVideoSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isVisible && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Video */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          src="/videos/flowers.mp4"
          muted
          loop
          playsInline
          autoPlay
        />
        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.3))]" />
      </motion.div>

      {/* Title overlay on video */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6">
        <motion.p
          className="font-sans-light text-[10px] tracking-[0.45em] uppercase text-white/60"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          You are invited to celebrate
        </motion.p>
        <motion.h1
          className="mt-6 font-display text-5xl sm:text-7xl md:text-9xl font-light text-white leading-[0.95] text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ textShadow: "0 4px 40px rgba(0,0,0,0.4)" }}
        >
          Sarah
          <span className="block font-romantic text-2xl sm:text-3xl italic text-gold mt-2 mb-2">&amp;</span>
          James
        </motion.h1>
        <motion.div
          className="mt-8 w-32 sm:w-48 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 2.2, duration: 1.2 }}
        />
        <motion.p
          className="mt-6 font-romantic text-base sm:text-lg tracking-[0.12em] text-white/70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.6, duration: 1 }}
        >
          June 15, 2026
        </motion.p>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5, duration: 1 }}
      >
        <span className="font-sans-light text-[9px] tracking-[0.3em] uppercase text-white/50">Scroll</span>
        <motion.div
          className="w-[1px] h-8 bg-gradient-to-b from-white/50 to-transparent"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </div>
  );
}