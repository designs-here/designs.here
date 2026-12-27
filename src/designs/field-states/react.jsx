import { useEffect, useRef } from "react";
import { fieldState } from "./field-states.js";
import "./field-states.css";

/** `check` gets the text and returns (or promises) { state: "good" | "bad" | "", words, ideas }. */
export function CheckedField({ label, ending, check, ...props }) {
  const root = useRef(null);
  const latest = useRef(check);
  latest.current = check;
  useEffect(() => fieldState(root.current, { check: (text) => latest.current(text) }), []);
  return (
    <div ref={root} className="dh-state">
      <label><span>{label}</span><input type="text" spellCheck={false} autoComplete="off" autoCapitalize="none" {...props} /><b>{ending}</b></label>
      <i aria-hidden="true">
        <svg viewBox="0 0 20 20"><path pathLength="1" d="m5 10.500 3.300 3.300 6.700-7.300" /></svg>
        <svg viewBox="0 0 20 20"><path pathLength="1" d="M6 6l8 8" /><path pathLength="1" d="M14 6l-8 8" /></svg>
      </i>
      <p role="status" />
      <div />
    </div>
  );
}
