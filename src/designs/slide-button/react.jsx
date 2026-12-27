import { useEffect, useRef } from "react";
import { slideButton } from "./slide-button.js";
import "./slide-button.css";

/** `reset` is how long the tick stays, in milliseconds. Use 0 to leave it there. */
export function SlideButton({ children, label, reset = 2200, onDone }) {
  const root = useRef(null);
  const latest = useRef(onDone);
  latest.current = onDone;
  useEffect(() => slideButton(root.current, { reset, onDone: () => latest.current?.() }), [reset]);
  return (
    <div ref={root} className="dh-slide">
      <span className="dh-slide-label">{children}</span>
      <button className="dh-slide-knob" type="button" aria-label={label}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path className="dh-slide-arrow" d="M5 12h14M13 6l6 6-6 6" />
          <path className="dh-slide-tick" pathLength="1" d="M5.500 12.500l4.300 4.300 8.700-9.300" />
        </svg>
      </button>
    </div>
  );
}
