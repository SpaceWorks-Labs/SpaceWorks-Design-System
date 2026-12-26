import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { currentTheme, subscribeTheme } from "../../lib/theme";
import { WOKU } from "./NotFoundWoku";
import { useReducedMotion } from "./DelightProvider";
import "./woku.css";

/**
 * Woku standing beside a section's copy: the section's one bold moment (docs/brand/README.md,
 * "Woku, the mascot"). Decorative only (aria-hidden, no pointer events). It trots on the spot twice
 * the first time it scrolls into view, then stands still; under reduced motion it is a still frame
 * from the start. Uses the shipped light or dark walk sheet as supplied: never recoloured or flipped.
 * Never place it inside or beside the box symbol (so never over the tiled-symbol backgrounds).
 */
export function WokuMoment({ facing = "right", className = "", paused = false }: { facing?: "left" | "right"; className?: string; paused?: boolean }) {
  const theme = useSyncExternalStore(subscribeTheme, currentTheme, () => "light" as const);
  const reduced = useReducedMotion();
  const node = useRef<HTMLSpanElement>(null);
  const [trot, setTrot] = useState(false);
  useEffect(() => {
    const target = node.current;
    if (reduced || paused || !target || typeof window.IntersectionObserver !== "function") return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { setTrot(true); observer.disconnect(); }
    }, { threshold: 0.6 });
    observer.observe(target);
    return () => observer.disconnect();
  }, [reduced, paused]);
  const sheet = (facing === "left" ? WOKU.walkLeft : WOKU.walkRight)[theme];
  return <span ref={node} aria-hidden="true" data-woku-moment="" data-trot={trot && !reduced && !paused ? "" : undefined}
    className={`sw-woku-moment ${className}`} style={{ backgroundImage: `url(${sheet})` }} />;
}
