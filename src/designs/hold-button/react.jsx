import { useEffect, useRef } from "react";
import { holdButton } from "./hold-button.js";
import "./hold-button.css";

export function HoldButton({ children = "Hold to delete", done = "Deleted", time = 1100, onDone }) {
  const button = useRef(null);
  const latest = useRef(onDone);
  latest.current = onDone;
  useEffect(() => holdButton(button.current, { time, done, onDone: () => latest.current?.() }), [time, done]);
  return (
    <button ref={button} className="dh-hold" type="button">
      <span className="dh-hold-under">{children}</span>
      <span className="dh-hold-over" aria-hidden="true">{children}</span>
      <span className="dh-hold-done" role="status" />
    </button>
  );
}
