"use client";

import { useEffect, useState } from "react";

// The UK is on GMT at both boundaries, so UTC matches midnight in the UK.
function christmasWindow(now: number) {
  const year = new Date(now).getUTCFullYear();
  const starts = Date.UTC(year, 11, 1);
  const ends = Date.UTC(year, 0, 7);

  if (now < ends) return { inSeason: true, nextChange: ends };
  if (now < starts) return { inSeason: false, nextChange: starts };
  return { inSeason: true, nextChange: Date.UTC(year + 1, 0, 7) };
}

export function useChristmasSeason(animated = false) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;

    function sync() {
      window.clearTimeout(timer);
      const now = Date.now();
      const { inSeason, nextChange } = christmasWindow(now);
      const motionAllowed = !animated || !reducedMotion.matches;

      setActive(inSeason && motionAllowed);
      if (motionAllowed) {
        timer = window.setTimeout(sync, Math.min(nextChange - now, 86_400_000));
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
  }, [animated]);

  return active;
}
