import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import flowerCenter from "@/assets/flower-center.png";
import dividerGold from "@/assets/divider-gold.png";
import floralCorner from "@/assets/floral-corner.png";
import floralGarland from "@/assets/floral-garland.png";
import Image from "next/image";

interface FloralIntroProps {
  videoUrl?: string;
  onSkip: () => void;
}

export function FloralIntro({ videoUrl = "https://www.w3schools.com/html/mov_bbb.mp4", onSkip }: FloralIntroProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <AnimatePresence>
      {!isOpen ? (
        <motion.div
          key="floral-intro"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
          style={{ background: "radial-gradient(ellipse at center, hsl(40, 30%, 96%), hsl(35, 25%, 90%))" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Corner ornaments */}
          <Image src={floralCorner} alt="" className="absolute top-0 left-0 w-28 sm:w-40 opacity-60 pointer-events-none" />
          <Image src={floralCorner} alt="" className="absolute top-0 right-0 w-28 sm:w-40 opacity-60 pointer-events-none -scale-x-100" />
          <Image src={floralCorner} alt="" className="absolute bottom-0 left-0 w-28 sm:w-40 opacity-60 pointer-events-none -scale-y-100" />
          <Image src={floralCorner} alt="" className="absolute bottom-0 right-0 w-28 sm:w-40 opacity-60 pointer-events-none -scale-x-100 -scale-y-100" />

          {/* Top garland */}
          <div className="absolute top-4 sm:top-8 inset-x-0 flex justify-center pointer-events-none">
            <Image src={floralGarland} alt="" className="w-[90%] max-w-xl opacity-60" />
          </div>

          {/* Bottom garland */}
          <div className="absolute bottom-4 sm:bottom-8 inset-x-0 flex justify-center pointer-events-none rotate-180">
            <Image src={floralGarland} alt="" className="w-[90%] max-w-xl opacity-60" />
          </div>

          {/* Main layout — vertical on mobile, horizontal on desktop */}
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-8 md:gap-12">

            {/* Top divider (mobile) / Left divider (desktop) */}
            <motion.img
              src={dividerGold.src}
              alt=""
              className="
                w-48 h-auto opacity-70
                sm:w-auto sm:h-72 md:h-96
                rotate-90 sm:rotate-0
              "
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 0.7, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            />

            {/* Center flower button */}
            <motion.div
              className="relative cursor-pointer flex-shrink-0"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.6, type: "spring", stiffness: 100 }}
              onClick={() => setIsOpen(true)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Glow behind flower */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ background: "radial-gradient(circle, hsla(40, 60%, 50%, 0.25), transparent 70%)" }}
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
              <Image
                src={flowerCenter}
                alt="Click to open"
                className="w-36 h-36 sm:w-44 sm:h-44 md:w-56 md:h-56 relative z-10 drop-shadow-[0_0_30px_hsla(40,60%,50%,0.4)]"
              />
              {/* Tap hint below flower */}
              <motion.p
                className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs sm:text-sm tracking-[0.2em] z-10"
                style={{ color: "hsl(40, 40%, 40%)" }}
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                Tap the flower
              </motion.p>
            </motion.div>

            {/* Bottom divider (mobile) / Right divider (desktop) */}
            <motion.img
              src={dividerGold.src}
              alt=""
              className="
                w-48 h-auto opacity-70
                sm:w-auto sm:h-72 md:h-96
                rotate-90 sm:rotate-0
              "
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 0.7, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            />
          </div>

          {/* Skip button */}
          <button
            type="button"
            onClick={onSkip}
            className="absolute right-5 top-5 z-30 rounded-full border px-5 py-2 text-[10px] tracking-[0.3em] backdrop-blur-sm transition hover:opacity-80"
            style={{
              borderColor: "hsla(40, 45%, 40%, 0.4)",
              backgroundColor: "hsla(40, 30%, 95%, 0.7)",
              color: "hsl(40, 30%, 30%)",
            }}
          >
            SKIP
          </button>
        </motion.div>
      ) : (
        <motion.div
          key="video-reveal"
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: "hsl(35, 25%, 92%)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Blooming flower animation over video */}
          <motion.div
            className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none"
            initial={{ scale: 1, opacity: 1 }}
            animate={{ scale: 3, opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <Image src={flowerCenter} alt="" className="w-56 h-56" />
          </motion.div>

          {/* Video */}
          <motion.div
            className="relative w-full max-w-3xl mx-4 aspect-video rounded-lg overflow-hidden shadow-xl"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <video
              className="w-full h-full object-cover"
              controls
              autoPlay
              src={videoUrl}
            />
          </motion.div>

          {/* Close button */}
          <button
            type="button"
            onClick={onSkip}
            className="absolute right-5 top-5 z-30 rounded-full border px-5 py-2 text-[10px] tracking-[0.3em] backdrop-blur-sm transition hover:opacity-80"
            style={{
              borderColor: "hsla(40, 45%, 40%, 0.4)",
              backgroundColor: "hsla(40, 30%, 95%, 0.7)",
              color: "hsl(40, 30%, 30%)",
            }}
          >
            CLOSE
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}