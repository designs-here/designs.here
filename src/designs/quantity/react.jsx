import { useEffect, useRef } from "react";
import { quantity } from "./quantity.js";
import "./quantity.css";

export function Quantity({ start = 1, min = 0, max = 99, label = "Quantity", onChange }) {
  const root = useRef(null);
  const latest = useRef(onChange);
  latest.current = onChange;
  useEffect(() => quantity(root.current, { onChange: (value) => latest.current?.(value) }), [min, max]);
  return (
    <div ref={root} className="dh-quantity" role="group" aria-label={label} data-min={min} data-max={max}>
      <button type="button" aria-label="One fewer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /></svg></button>
      <output aria-live="polite" dangerouslySetInnerHTML={{ __html: `<span>${Number(start)}</span>` }} />
      <button type="button" aria-label="One more"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14" /></svg></button>
    </div>
  );
}
