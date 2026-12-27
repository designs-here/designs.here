import { useEffect, useRef } from "react";
import { tooltips } from "./tooltip.js";
import "./tooltip.css";

/** `tools` is a list of { name, icon, onClick }. `show` is the place of one to start with showing. */
export function Toolbar({ label, tools, show }) {
  const root = useRef(null);
  useEffect(() => tooltips(root.current), []);
  return (
    <div ref={root} className="dh-tips" role="toolbar" aria-label={label} data-show={show}>
      <span className="dh-tips-bubble" aria-hidden="true" />
      {tools.map(({ name, icon, onClick }) => (
        <button key={name} type="button" aria-label={name} onClick={onClick}>{icon}</button>
      ))}
    </div>
  );
}
