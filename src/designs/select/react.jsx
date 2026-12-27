import { useEffect, useId, useRef } from "react";
import { selectBox } from "./select.js";
import "./select.css";

/** `options` is a list of { value, name, photo }. `start` is the value chosen to begin with. */
export function Select({ label, name, options, start = options[0].value, onChange }) {
  const root = useRef(null);
  const latest = useRef(onChange);
  latest.current = onChange;
  const id = useId();
  const first = options.find((option) => option.value === start) ?? options[0];
  useEffect(() => selectBox(root.current, { onChange: (value) => latest.current?.(value) }), []);
  return (
    <div ref={root} className="dh-select">
      <button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls={id} aria-label={label}>
        {first.photo && <img src={first.photo} alt="" />}
        <span>{first.name}</span>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7 8 3-3 3 3M7 12l3 3 3-3" /></svg>
      </button>
      <ul role="listbox" id={id} aria-label={label}>
        {options.map((option, n) => (
          <li key={option.value} role="option" id={`${id}-${n}`} data-value={option.value} aria-selected={option === first}>
            {option.photo && <img src={option.photo} alt="" />}
            <span>{option.name}</span>
          </li>
        ))}
      </ul>
      <input type="hidden" name={name} defaultValue={first.value} />
    </div>
  );
}
