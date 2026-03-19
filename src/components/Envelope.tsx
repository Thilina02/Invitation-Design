"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

export type EnvelopeStage = "closed" | "opening" | "revealed" | "fullscreen";

export function Envelope({
  stage,
  onClick,
  children,
}: {
  stage: EnvelopeStage;
  onClick: () => void;
  children?: ReactNode;
}) {
  const isOpen = stage === "opening" || stage === "revealed" || stage === "fullscreen";

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative isolate outline-none"
      aria-label="Open wedding envelope"
    >
      <div
        className="relative"
        style={{
          perspective: 1200,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Soft outer glow */}
        <div className="pointer-events-none absolute -inset-8 -z-10 rounded-[48px] bg-[radial-gradient(closest-side,rgba(255,105,180,.22),rgba(255,105,180,0))] blur-2xl transition-opacity duration-700 group-hover:opacity-95" />

        {/* Envelope base */}
        <div className="relative h-[280px] w-[420px] rounded-[28px] border border-white/60 bg-[linear-gradient(145deg,rgba(255,255,255,.78),rgba(255,228,225,.62),rgba(255,182,193,.36))] shadow-[var(--shadow-soft)] transition-transform duration-700 will-change-transform group-hover:scale-[1.01]">
          {/* Inner satin */}
          <div className="absolute inset-[10px] rounded-[22px] bg-[radial-gradient(700px_300px_at_50%_0%,rgba(255,255,255,.85),rgba(255,255,255,.25)_60%,rgba(255,182,193,.18))] shadow-[inset_0_1px_0_rgba(255,255,255,.8),inset_0_-18px_35px_rgba(52,20,34,.08)]" />

          {/* Bottom fold */}
          <div
            className="absolute bottom-[12px] left-[12px] right-[12px] top-[116px] rounded-[18px]"
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 80%)",
              background:
                "linear-gradient(180deg, rgba(255,228,225,.40), rgba(250,218,221,.65))",
              boxShadow: "0 -10px 28px rgba(52,20,34,.10)",
              opacity: 0.95,
            }}
          />

          {/* Side folds */}
          <div
            className="absolute bottom-[12px] left-[12px] top-[114px] w-[54%]"
            style={{
              clipPath: "polygon(0 0, 100% 48%, 0 100%)",
              background:
                "linear-gradient(135deg, rgba(255,255,255,.35), rgba(255,182,193,.35))",
              boxShadow: "inset 1px 0 0 rgba(255,255,255,.45)",
            }}
          />
          <div
            className="absolute bottom-[12px] right-[12px] top-[114px] w-[54%]"
            style={{
              clipPath: "polygon(100% 0, 100% 100%, 0 48%)",
              background:
                "linear-gradient(225deg, rgba(255,255,255,.35), rgba(255,182,193,.35))",
              boxShadow: "inset -1px 0 0 rgba(255,255,255,.45)",
            }}
          />

          {/* Content well (video/letter rises from here) */}
          <div className="absolute inset-[22px] overflow-hidden rounded-[18px]">
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,.60),rgba(255,255,255,.15))]" />
            <div className="relative h-full">{children}</div>
          </div>

          {/* Wax seal */}
          <div className="absolute left-1/2 top-[160px] z-20 -translate-x-1/2">
            <div className="relative h-12 w-12 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,.55),rgba(255,105,180,.85)_55%,rgba(52,20,34,.25))] shadow-[0_14px_30px_rgba(52,20,34,.22),inset_0_2px_0_rgba(255,255,255,.55)]">
              <div className="absolute inset-[10px] rounded-full border border-white/40" />
              <div className="absolute inset-0 grid place-items-center text-[10px] font-semibold tracking-[0.24em] text-white/90">
                W
              </div>
            </div>
          </div>

          {/* Top flap */}
          <motion.div
            className="absolute left-[12px] right-[12px] top-[12px] z-30 h-[170px] rounded-[18px]"
            style={{
              transformOrigin: "50% 0%",
              transformStyle: "preserve-3d",
              clipPath: "polygon(0 0, 100% 0, 50% 72%)",
              background:
                "linear-gradient(180deg, rgba(255,255,255,.78), rgba(250,218,221,.62), rgba(255,182,193,.38))",
              boxShadow: "0 18px 40px rgba(52,20,34,.14)",
            }}
            animate={{
              rotateX: isOpen ? -168 : 0,
              y: isOpen ? -6 : 0,
            }}
            transition={{
              duration: 1.35,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {/* Flap sheen */}
            <div className="absolute inset-0 rounded-[18px] bg-[radial-gradient(500px_220px_at_50%_10%,rgba(255,255,255,.9),rgba(255,255,255,0)_60%)] opacity-70" />
          </motion.div>

          {/* Edge highlight */}
          <div className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-white/50" />
        </div>

        {/* Hint text */}
        <div className="mt-6 text-center text-xs tracking-[0.28em] text-[#2b1c21]/60">
          {stage === "closed" ? "TAP TO OPEN" : stage === "revealed" ? "A MOMENT…" : "\u00A0"}
        </div>
      </div>
    </button>
  );
}

