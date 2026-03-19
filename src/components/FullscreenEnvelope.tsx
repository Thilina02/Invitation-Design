import { AnimatePresence, motion } from "framer-motion";

export function FullscreenEnvelope({
  isOpen,
  onOpen,
  onSkip,
}: {
  isOpen: boolean;
  onOpen: () => void;
  onSkip: () => void;
}) {
  return (
    <AnimatePresence>
      {!isOpen ? (
        <motion.div
          key="envelope"
          className="fixed inset-0 z-50"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <button
            type="button"
            onClick={onOpen}
            className="relative h-full w-full cursor-pointer select-none"
            aria-label="Open envelope"
          >
            <div className="absolute inset-0" style={{ perspective: 1200 }}>
              {/* Paper base */}
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,.85),rgba(255,255,255,.65)),radial-gradient(900px_650px_at_50%_15%,rgba(255,255,255,.9),rgba(255,255,255,.25)_55%,rgba(0,0,0,.06))]">
                <div
                  className="absolute inset-0 opacity-[0.18] mix-blend-multiply"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, rgba(60,40,20,.03) 0px, rgba(60,40,20,.03) 1px, rgba(255,255,255,0) 2px, rgba(255,255,255,0) 6px), repeating-linear-gradient(90deg, rgba(60,40,20,.02) 0px, rgba(60,40,20,.02) 1px, rgba(255,255,255,0) 2px, rgba(255,255,255,0) 7px)",
                  }}
                />
              </div>

              {/* Diagonal folds */}
              <div className="absolute inset-0">
                {/* Top flap */}
                <motion.div
                  className="absolute inset-0"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 50% 58%)",
                    transformOrigin: "50% 0%",
                    transformStyle: "preserve-3d",
                    background:
                      "linear-gradient(180deg, rgba(255,255,255,.82), rgba(241,236,226,.88) 55%, rgba(220,206,179,.55))",
                    boxShadow: "0 40px 120px rgba(52,20,34,.14)",
                  }}
                  animate={{
                    rotateX: isOpen ? -170 : 0,
                    y: isOpen ? -18 : 0,
                  }}
                  transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(800px_460px_at_50%_0%,rgba(255,255,255,.85),rgba(255,255,255,0)_62%)] opacity-70" />
                </motion.div>

                {/* Bottom fold */}
                <div
                  className="absolute inset-0"
                  style={{
                    clipPath: "polygon(0 100%, 100% 100%, 50% 44%)",
                    background:
                      "linear-gradient(0deg, rgba(220,206,179,.62), rgba(241,236,226,.72), rgba(255,255,255,.55))",
                  }}
                />

                {/* Left fold */}
                <div
                  className="absolute inset-0"
                  style={{
                    clipPath: "polygon(0 0, 50% 58%, 0 100%)",
                    background:
                      "linear-gradient(135deg, rgba(255,255,255,.38), rgba(220,206,179,.52))",
                  }}
                />

                {/* Right fold */}
                <div
                  className="absolute inset-0"
                  style={{
                    clipPath: "polygon(100% 0, 100% 100%, 50% 58%)",
                    background:
                      "linear-gradient(225deg, rgba(255,255,255,.38), rgba(220,206,179,.52))",
                  }}
                />
              </div>

              {/* Wax seal */}
              <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-[5%]">
                <div className="relative h-28 w-28">
                  <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,.75),rgba(168,194,236,.95)_55%,rgba(70,92,128,.55))] shadow-[0_40px_80px_rgba(0,0,0,.22),inset_0_3px_0_rgba(255,255,255,.65)]" />
                  <div className="absolute -inset-[6px] rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,.55),rgba(168,194,236,.55)_55%,rgba(70,92,128,.28))] blur-[1px] opacity-75" />
                  <div className="absolute inset-[12px] rounded-full border border-white/45 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,.25),rgba(255,255,255,0)_65%)]" />
                  <div className="absolute inset-0 grid place-items-center">
                    <div className="text-center leading-none text-white/70 [text-shadow:0_1px_0_rgba(255,255,255,.25)]">
                      <div className="font-display text-[28px] tracking-tight">❦</div>
                      <div className="mt-1 font-romantic text-[11px] tracking-[0.26em]">
                        LOVE
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Skip pill */}
              <div className="absolute right-6 top-6 z-30">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSkip();
                  }}
                  className="rounded-full border border-white/45 bg-white/25 px-5 py-2 font-sans-light text-[11px] tracking-[0.28em] text-foreground/55 backdrop-blur-md transition hover:bg-white/35"
                >
                  SKIP
                </button>
              </div>

              {/* Tap hint */}
              <div className="absolute bottom-10 left-1/2 z-30 -translate-x-1/2 text-[12px] tracking-[0.08em] text-foreground/55">
                <motion.span
                  className="font-romantic"
                  animate={{ opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  Tap to open
                </motion.span>
              </div>
            </div>
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}