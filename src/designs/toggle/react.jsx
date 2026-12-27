import "./toggle.css";

/** Takes everything a checkbox does: checked, defaultChecked, onChange, disabled, name. */
export function Toggle({ label, ...props }) {
  return (
    <label className="dh-toggle">
      <input type="checkbox" role="switch" aria-label={label} {...props} />
      <span />
    </label>
  );
}
