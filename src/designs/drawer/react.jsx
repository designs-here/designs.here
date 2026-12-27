import { useEffect, useRef } from "react";
import { drawer } from "./drawer.js";
import "./drawer.css";

/** Give it a parent with a height. `behind` is what the sheet slides over. */
export function Drawer({ label, behind, stops = [0.24, 0.62, 1], start = 1, onStop, children }) {
  const root = useRef(null);
  const latest = useRef(onStop);
  latest.current = onStop;
  useEffect(() => drawer(root.current, { stops, start, onStop: (index) => latest.current?.(index) }), [stops.join()]);
  return (
    <div ref={root} className="dh-drawer">
      {behind}
      <section className="dh-drawer-sheet" tabIndex={0} aria-label={label}>
        <span className="dh-drawer-grip" aria-hidden="true" />
        {children}
      </section>
    </div>
  );
}
