"use client";

import { useEffect, useState } from "react";

// January is on GMT in the UK. Keep the effect through all of 6 January.
const seasonEnds = Date.UTC(2027, 0, 7);

export function useChristmasSeason(animated = false) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;

    function sync() {
      window.clearTimeout(timer);
      const remaining = seasonEnds - Date.now();
      setActive(remaining > 0 && (!animated || !reducedMotion.matches));

      if (remaining > 0 && (!animated || !reducedMotion.matches)) {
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
  }, [animated]);

  return active;
}
