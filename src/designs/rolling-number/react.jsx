import { useEffect, useRef } from "react";
import { rollingNumber } from "./rolling-number.js";
import "./rolling-number.css";

/** Change `value` and it rolls there. `format` turns a number into what is written. */
export function RollingNumber({ value, format = (number) => number.toLocaleString("en-GB"), children }) {
  const root = useRef(null);
  const wheels = useRef(null);
  const first = useRef(value);
  useEffect(() => (wheels.current = rollingNumber(root.current, { format })), []);
  useEffect(() => wheels.current?.set(value), [value]);
  return (
    <p ref={root} className="dh-odometer" data-values={first.current}>
      <b />
      <span>{children}</span>
    </p>
  );
}
