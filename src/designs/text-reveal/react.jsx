import { useEffect, useRef } from "react";
import { textReveal } from "./text-reveal.js";
import "./text-reveal.css";

/** `children` is the text, and only text. `each` is the time between two words, in milliseconds. */
export function TextReveal({ children, each = 70 }) {
  const root = useRef(null);
  useEffect(() => textReveal(root.current, { each }), [children, each]);
  return <p key={children} ref={root} className="dh-focus">{children}</p>;
}
