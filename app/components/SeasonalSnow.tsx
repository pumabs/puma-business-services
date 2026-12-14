"use client";

import type { CSSProperties } from "react";
import { useChristmasSeason } from "./useChristmasSeason";

export default function SeasonalSnow({ hero = false }: { hero?: boolean }) {
  const active = useChristmasSeason(true);

  if (!active) return null;

  return (
    <div aria-hidden="true" className={hero ? "seasonal-snow seasonal-snow--hero" : "seasonal-snow"}>
      {Array.from({ length: hero ? 26 : 40 }, (_, index) => {
        const duration = 11 + (index * 7) % 10;
        return (
          <span
            key={index}
            style={{
              left: `${4 + ((index * 31 + (hero ? 17 : 0)) % 92)}%`,
              width: `${3 + (index % 5)}px`,
              opacity: 0.53 + (index % 5) * 0.095,
              animationDuration: `${duration}s`,
              animationDelay: `-${((index * 0.618 + (hero ? 0.27 : 0)) % 1) * duration}s`,
              "--snow-drift": `${(index % 7 - 3) * 13}px`,
            } as CSSProperties}
          />
        );
      })}
    </div>
  );
}
