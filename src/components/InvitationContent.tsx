import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import floralTop from "@/assets/floral-top.png";
import floralBottom from "@/assets/floral-bottom.png";
import dividerGold from "@/assets/divider-gold.png";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + i * 0.12, duration: 1, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function InvitationContent() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const parallaxOpacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

  return (
    <motion.div
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-ivory"
      style={{ y: parallaxY, opacity: parallaxOpacity }}
    >
      {/* Subtle linen texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, hsl(var(--dusty-rose)) 1px, transparent 1px),
            radial-gradient(circle at 75% 75%, hsl(var(--sage)) 0.5px, transparent 0.5px),
            repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.008) 10px, rgba(0,0,0,0.008) 11px)`,
          backgroundSize: "80px 80px, 60px 60px, 14px 14px",
        }}
      />

      {/* Cinematic vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,hsl(var(--background)/0.6)_100%)]" />

      {/* Double gold border frame */}
      <div className="pointer-events-none absolute inset-3 sm:inset-6 border border-gold-light rounded-sm opacity-30" />
      <div className="pointer-events-none absolute inset-5 sm:inset-9 border border-gold-light rounded-sm opacity-15" />

      {/* Corner floral accents */}
      {["top-3 left-3 sm:top-6 sm:left-6", "top-3 right-3 sm:top-6 sm:right-6 -scale-x-100", "bottom-3 left-3 sm:bottom-6 sm:left-6 -scale-y-100", "bottom-3 right-3 sm:bottom-6 sm:right-6 -scale-x-100 -scale-y-100"].map((pos, i) => (
        <div key={i} className={`pointer-events-none absolute ${pos} w-16 h-16 sm:w-24 sm:h-24 opacity-20`}>
          <svg viewBox="0 0 100 100" className="w-full h-full text-gold">
            <path d="M5,5 Q5,50 30,70 Q50,85 80,95" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.6" />
            <path d="M5,5 Q30,5 55,25 Q75,40 95,80" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.6" />
            <circle cx="25" cy="35" r="4" fill="currentColor" opacity="0.3" />
            <circle cx="45" cy="55" r="3" fill="currentColor" opacity="0.25" />
          </svg>
        </div>
      ))}

      {/* Top floral arrangement */}
      <motion.div
        className="absolute -top-6 left-1/2 -translate-x-1/2 w-[280px] sm:w-[400px] md:w-[480px] pointer-events-none"
        initial={{ opacity: 0, y: -50, scale: 0.9 }}
        whileInView={{ opacity: 0.9, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay: 0.1 }}
      >
        <img src={floralTop.src} alt="" className="w-full drop-shadow-[0_10px_30px_rgba(0,0,0,0.08)]" />
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-28">
        <motion.p
          className="font-sans-light text-[10px] sm:text-[11px] tracking-[0.4em] uppercase text-muted-foreground"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
        >
          Together with their families
        </motion.p>

        <motion.div
          className="mt-12 text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={1}
        >
          <h1 className="font-display text-5xl sm:text-7xl md:text-[5.5rem] font-light text-foreground leading-[1.05] drop-shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
            Sarah
          </h1>
          <motion.p
            className="my-4 font-romantic text-3xl sm:text-4xl italic text-gold"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            &amp;
          </motion.p>
          <h1 className="font-display text-5xl sm:text-7xl md:text-[5.5rem] font-light text-foreground leading-[1.05] drop-shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
            James
          </h1>
        </motion.div>

        <motion.div
          className="mt-10 w-48 sm:w-72"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={2}
        >
          <img src={dividerGold.src} alt="" className="w-full opacity-50" />
        </motion.div>

        <motion.p
          className="mt-10 font-sans-light text-[10px] sm:text-[11px] tracking-[0.35em] uppercase text-muted-foreground"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={3}
        >
          Request the pleasure of your company
        </motion.p>

        <motion.div
          className="mt-12 text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={4}
        >
          <p className="font-romantic text-base sm:text-lg tracking-[0.15em] text-muted-foreground">Saturday</p>
          <p className="mt-3 font-display text-4xl sm:text-6xl font-light text-foreground">
            June 15
          </p>
          <p className="mt-2 font-romantic text-base sm:text-lg tracking-[0.15em] text-muted-foreground">
            Two Thousand Twenty Six
          </p>
          <div className="mx-auto mt-6 w-16 h-[1px] bg-gradient-to-r from-transparent via-[hsl(var(--gold)/0.4)] to-transparent" />
          <p className="mt-5 font-sans-light text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-muted-foreground">
            At half past four in the afternoon
          </p>
        </motion.div>

        <motion.div
          className="mt-12 w-36 sm:w-52"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={5}
        >
          <img src={dividerGold.src} alt="" className="w-full opacity-35" />
        </motion.div>

        <motion.div
          className="mt-12 text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={6}
        >
          <p className="font-display text-xl sm:text-3xl font-light text-foreground">
            The Grand Garden Estate
          </p>
          <p className="mt-3 font-romantic text-sm sm:text-base tracking-wide text-muted-foreground">
            123 Blossom Lane, Florence, Italy
          </p>
        </motion.div>

        <motion.div
          className="mt-16"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={7}
        >
          <button className="group relative overflow-hidden rounded-none border border-gold-light bg-transparent px-12 py-4 font-sans-light text-[10px] tracking-[0.35em] uppercase text-foreground transition-all duration-700 hover:border-accent hover:shadow-[0_0_40px_hsl(var(--gold)/0.12)]">
            <span className="relative z-10">Kindly Respond</span>
            <div className="absolute inset-0 -translate-x-full bg-[linear-gradient(90deg,transparent,hsl(var(--gold-light)/0.2),transparent)] transition-transform duration-1000 group-hover:translate-x-full" />
            {/* Corner accents on button */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[hsl(var(--gold)/0.4)]" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[hsl(var(--gold)/0.4)]" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[hsl(var(--gold)/0.4)]" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[hsl(var(--gold)/0.4)]" />
          </button>
        </motion.div>

        <motion.p
          className="mt-20 font-romantic text-base sm:text-lg italic text-muted-foreground/50"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={8}
        >
          "Two souls, one heart"
        </motion.p>
      </div>

      {/* Bottom floral arrangement */}
      <motion.div
        className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[240px] sm:w-[340px] md:w-[420px] pointer-events-none rotate-180"
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        whileInView={{ opacity: 0.8, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay: 0.3 }}
      >
        <img src={floralBottom.src} alt="" className="w-full drop-shadow-[0_-10px_30px_rgba(0,0,0,0.08)]" />
      </motion.div>
    </motion.div>
  );
}