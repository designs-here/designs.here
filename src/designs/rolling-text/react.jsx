import { useEffect, useRef } from "react";
import { rollingText } from "./rolling-text.js";
import "./rolling-text.css";

/** `children` is the text, and only text. */
export function RollingText({ children, ...props }) {
  const root = useRef(null);
  useEffect(() => rollingText(root.current), [children]);
  return <a key={children} ref={root} className="dh-roll" {...props}>{children}</a>;
}
