import { useEffect, useRef } from "react";
import { statusDot } from "./status-dot.js";
import "./status-dot.css";

/** `state` is "good", "slow", "down" or "off". `words` say it. */
export function Status({ state = "good", words }) {
  const root = useRef(null);
  const dot = useRef(null);
  const first = useRef({ state, words });
  useEffect(() => (dot.current = statusDot(root.current)), []);
  useEffect(() => dot.current?.set(state, words), [state, words]);
  return (
    <div ref={root} className="dh-status" role="status" data-state={first.current.state}>
      <i />
      <span>{first.current.words}</span>
    </div>
  );
}
