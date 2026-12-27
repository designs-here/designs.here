import { useEffect, useRef } from "react";
import { pixelReveal } from "./pixel-reveal.js";
import "./pixel-reveal.css";

/** Plays when it appears, and again on a "play" event. `across` is how many big squares there are side by side. */
export function PixelReveal({ src, alt, across = 6, time = 1700 }) {
  const root = useRef(null);
  useEffect(() => pixelReveal(root.current, { across, time }), [src, across, time]);
  return (
    <div ref={root} className="dh-pixels">
      <img src={src} alt={alt} />
      <canvas aria-hidden="true" />
    </div>
  );
}
