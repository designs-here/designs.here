import { useEffect, useRef } from "react";
import { keyChip } from "./key-chip.js";
import "./key-chip.css";

/** `name` is the key as the browser calls it, such as "Shift" or "d". With it, the chip goes down along with the real key. */
export function Key({ name, children = name }) {
  const chip = useRef(null);
  useEffect(() => (name ? keyChip(chip.current) : undefined), [name]);
  return <kbd ref={chip} className="dh-key" data-key={name}>{children}</kbd>;
}
