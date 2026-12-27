import { useEffect, useRef } from "react";
import { assistantRing } from "./ai-orb.js";
import "./ai-orb.css";

/** `state` is "idle", "listening", "thinking" or "talking", and `words` go in the middle. `level` is a function that says how loud it is, from 0 to 1. */
export function AssistantRing({ state = "idle", words, level, ...props }) {
  const root = useRef(null);
  const ring = useRef(null);
  const loud = useRef(level);
  loud.current = level;
  const first = useRef({ state, words });
  useEffect(() => (ring.current = assistantRing(root.current, { press: false, level: level && (() => loud.current()) })), []);
  useEffect(() => ring.current?.set(state, words), [state, words]);
  return (
    <button ref={root} className="dh-ring-ai" type="button" data-state={first.current.state} {...props}>
      <canvas aria-hidden="true" />
      <span>{first.current.words}</span>
    </button>
  );
}
