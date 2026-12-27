import { useEffect, useRef } from "react";
import { textArea } from "./textarea.js";
import "./textarea.css";

export function Textarea({ label, limit = 280, ...props }) {
  const root = useRef(null);
  useEffect(() => textArea(root.current), [limit]);
  return (
    <label ref={root} className="dh-area">
      <span>{label}</span>
      <textarea rows={2} data-limit={limit} {...props} />
      <output aria-live="polite">
        <b />
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <circle cx="10" cy="10" r="8" />
          <circle cx="10" cy="10" r="8" pathLength="1" />
        </svg>
      </output>
    </label>
  );
}
