import { useEffect, useRef } from "react";
import { amountField } from "./input-affix.js";
import "./input-affix.css";

export function AmountField({ before = "£", after, label, start = "", most, onChange }) {
  const root = useRef(null);
  const latest = useRef(onChange);
  latest.current = onChange;
  useEffect(() => amountField(root.current, { most, onChange: (value) => latest.current?.(value) }), [most]);
  return (
    <label ref={root} className="dh-amount">
      <span>{before}</span>
      <input type="text" inputMode="numeric" defaultValue={start} aria-label={label} />
      <span>{after}</span>
    </label>
  );
}
