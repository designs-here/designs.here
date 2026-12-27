import { useEffect, useRef } from "react";
import { daybreak } from "./daybreak.js";
import "./daybreak.css";

/** What you put inside sits between the two horizons. */
export function Daybreak({ children }) {
  const root = useRef(null);
  useEffect(() => daybreak(root.current), []);
  return (
    <section ref={root} className="dh-daybreak">
      <canvas aria-hidden="true" />
      <div className="dh-daybreak-content">{children}</div>
    </section>
  );
}
