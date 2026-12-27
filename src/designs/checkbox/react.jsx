import "./checkbox.css";

/** Takes everything a checkbox does: checked, defaultChecked, onChange, name. */
export function Checkbox({ children, ...props }) {
  return (
    <label className="dh-check">
      <input type="checkbox" {...props} />
      <svg viewBox="0 0 20 20" aria-hidden="true"><path pathLength="1" d="m5.500 10.300 3.200 3.200 6-6.700" /></svg>
      <span>{children}</span>
    </label>
  );
}

/** A card of them, with a fine line between. */
export function Checklist({ children }) {
  return <div className="dh-checks">{children}</div>;
}
