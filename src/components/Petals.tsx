"use client";

import type { CSSProperties } from "react";
import { useEffect, useState } from "react";

type Petal = {
  size: number;
  blur: number;
  duration: number;
  delay: number;
  x0: string;
  x1: string;
  r: string;
  o: number;
};

export function Petals({ density = 9 }: { density?: number }) {
  // Important: avoid hydration mismatches by not using Math.random() during SSR render.
  // We generate petals only after mount, so server + first client render match.
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)]!;
    const xs = ["8vw", "18vw", "30vw", "44vw", "60vw", "74vw", "86vw", "94vw"];
    setPetals(
      Array.from({ length: density }).map(() => {
        const x0 = pick(xs);
        const x1 = pick(xs);
        return {
          size: rand(10, 22),
          blur: rand(0, 1.6),
          duration: rand(10, 18),
          delay: rand(0, 7),
          x0,
          x1,
          r: `${rand(220, 460).toFixed(0)}deg`,
          o: rand(0.28, 0.6),
        };
      }),
    );
  }, [density]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {petals.map((p, i) => (
        <span
          // eslint-disable-next-line react/no-array-index-key
          key={i}
          className="absolute left-0 top-0"
          style={
            {
              width: `${p.size}px`,
              height: `${p.size * 0.72}px`,
              filter: `blur(${p.blur}px)`,
              borderRadius: "999px 999px 999px 999px / 900px 900px 450px 450px",
              background:
                "linear-gradient(135deg, rgba(255,105,180,.45), rgba(255,182,193,.35) 55%, rgba(255,255,255,.35))",
              boxShadow:
                "0 10px 28px rgba(52,20,34,.10), inset 0 1px 0 rgba(255,255,255,.55)",
              opacity: 0,
              animation: `petalFloat ${p.duration}s linear ${p.delay}s infinite`,
              ["--x0" as never]: p.x0,
              ["--x1" as never]: p.x1,
              ["--r" as never]: p.r,
              ["--o" as never]: String(p.o),
              transform: "translate3d(0,110vh,0)",
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

