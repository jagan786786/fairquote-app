import { useEffect, useRef, useState } from "react";

import { prefersReducedMotion } from "@/lib/motion";

/** Eases from the number on screen to `target`. Starts at `target`, so nothing counts up on load. */
export function useCountUp(target: number, duration = 450) {
  const [value, setValue] = useState(target);
  const shown = useRef(target);

  useEffect(() => {
    const from = shown.current;
    if (from === target) return;
    const start = performance.now();
    const length = prefersReducedMotion() ? 0 : duration;
    let frame = requestAnimationFrame(function tick(now) {
      const progress = length === 0 ? 1 : Math.min(Math.max(now - start, 0) / length, 1);
      shown.current = Math.round(from + (target - from) * (1 - (1 - progress) ** 3));
      setValue(shown.current);
      if (progress < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return value;
}
