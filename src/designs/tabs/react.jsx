import { useEffect, useId, useRef } from "react";
import { tabs } from "./tabs.js";
import "./tabs.css";

/** `sheets` is a list of { name, photo, content }. */
export function Tabs({ label, sheets, onChange }) {
  const root = useRef(null);
  const latest = useRef(onChange);
  latest.current = onChange;
  const id = useId();
  useEffect(() => tabs(root.current, { onChange: (index) => latest.current?.(index) }), []);
  return (
    <div ref={root} className="dh-tabs">
      <div role="tablist" aria-label={label}>
        {sheets.map(({ name }, n) => (
          <button key={name} type="button" role="tab" id={`${id}-tab-${n}`} aria-controls={`${id}-sheet-${n}`} aria-selected={n === 0} tabIndex={n ? -1 : 0}>
            {name}
          </button>
        ))}
        <i aria-hidden="true" />
      </div>
      <div className="dh-tabs-sheets">
        {sheets.map(({ name, photo, content }, n) => (
          <div key={name} role="tabpanel" id={`${id}-sheet-${n}`} aria-labelledby={`${id}-tab-${n}`} hidden={n > 0}>
            {photo && <img src={photo} alt="" />}
            <p>{content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
