import "./text-field.css";

/** Takes everything an input does. Use `type`, `required` and `pattern` to say what a good answer is. */
export function TextField({ label, ...props }) {
  return (
    <label className="dh-field">
      <input placeholder=" " {...props} />
      <span>{label}</span>
      <svg viewBox="0 0 20 20" aria-hidden="true"><path pathLength="1" d="m4.500 10.500 3.600 3.600 7.400-8" /></svg>
    </label>
  );
}
