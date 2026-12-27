import { useId } from "react";
import "./segmented-control.css";

/** Two to five options. */
export function SegmentedControl({ options, value, onChange, label }) {
  const name = useId();
  return (
    <fieldset className="dh-segmented" style={{ "--count": options.length }}>
      <legend>{label}</legend>
      {options.map((option) => (
        <label key={option}>
          <input type="radio" name={name} checked={option === value} onChange={() => onChange(option)} />
          {option}
        </label>
      ))}
      <div className="dh-segmented-pill" aria-hidden="true">
        {options.map((option) => <span key={option}>{option}</span>)}
      </div>
    </fieldset>
  );
}
