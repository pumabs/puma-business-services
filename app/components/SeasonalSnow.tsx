"use client";

import { useEffect, useState, type CSSProperties } from "react";

// January is on GMT in the UK. Keep the effect through all of 6 January.
const snowEnds = Date.UTC(2027, 0, 7);

export default function SeasonalSnow({ hero = false }: { hero?: boolean }) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;

    function sync() {
      window.clearTimeout(timer);
      const remaining = snowEnds - Date.now();
      setActive(remaining > 0 && !reducedMotion.matches);

      if (remaining > 0 && !reducedMotion.matches) {
        timer = window.setTimeout(sync, Math.min(remaining, 86_400_000));
      }
    }

    sync();
    reducedMotion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearTimeout(timer);
      reducedMotion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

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
