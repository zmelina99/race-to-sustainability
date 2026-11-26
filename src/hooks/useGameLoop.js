import { useEffect, useRef } from "react";

/**
 * Calls `onFrame(dtSeconds, nowMs)` on every animation frame while `active` is true.
 */
export function useGameLoop(onFrame, active) {
  const callback = useRef(onFrame);
  callback.current = onFrame;

  useEffect(() => {
    if (!active) return;
    let frameId;
    let last = performance.now();

    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      callback.current(dt, now);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active]);
}
