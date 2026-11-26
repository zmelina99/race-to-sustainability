import { useEffect, useRef } from "react";

const ARROW_KEYS = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];

/** Tracks which arrow keys are held down. Returns a ref so reading it never causes a re-render. */
export function useKeyboard() {
  const keys = useRef({ ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false });

  useEffect(() => {
    const handle = (pressed) => (e) => {
      if (!ARROW_KEYS.includes(e.key)) return; // leave browser shortcuts alone
      e.preventDefault(); // stop arrows from scrolling the page
      keys.current[e.key] = pressed;
    };
    const down = handle(true);
    const up = handle(false);
    const releaseAll = () => ARROW_KEYS.forEach((k) => (keys.current[k] = false));

    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", releaseAll); // avoid a "stuck" key after switching windows
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", releaseAll);
    };
  }, []);

  return keys;
}
