import { useEffect, useRef } from "react";
import { glassOpening } from "./glass-opening.js";
import "./glass-opening.css";

/** Plays when it appears, and again on a "play" event. `length` is how long it takes, in milliseconds. */
export function GlassOpening({ src, alt, length = 1900 }) {
  const root = useRef(null);
  useEffect(() => glassOpening(root.current, { length }), [src, length]);
  return <div ref={root} className="dh-pane"><img src={src} alt={alt} /></div>;
}
