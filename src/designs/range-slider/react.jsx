import { useEffect, useRef } from "react";
import { rangeSlider } from "./range-slider.js";
import "./range-slider.css";

/** `bars` is how many there are at each step of the way, cheapest first. */
export function RangeSlider({ label, bars, max = 300, step = 5, start = [0, max], format, count, onChange }) {
  const root = useRef(null);
  const latest = useRef(onChange);
  latest.current = onChange;
  useEffect(() => rangeSlider(root.current, { format, count, onChange: (range) => latest.current?.(range) }), [bars.join()]);
  return (
    <div ref={root} className="dh-range" role="group" aria-label={label} data-bars={bars.join(" ")}>
      <p><b><output /> to <output /></b><span /></p>
      <div className="dh-range-bars" aria-hidden="true" />
      <div className="dh-range-track">
        <input type="range" min="0" max={max} step={step} defaultValue={start[0]} aria-label="Lowest" />
        <input type="range" min="0" max={max} step={step} defaultValue={start[1]} aria-label="Highest" />
      </div>
    </div>
  );
}
