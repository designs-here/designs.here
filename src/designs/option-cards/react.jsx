import { useId } from "react";
import "./option-cards.css";

/** `options` is a list of { id, name, note, price }, up to four of them. */
export function OptionCards({ label, options, value, onChange }) {
  const group = useId();
  return (
    <fieldset className="dh-options">
      <legend>{label}</legend>
      {options.map(({ id, name, note, price }) => (
        <label key={id}>
          <input type="radio" name={group} checked={id === value} onChange={() => onChange(id)} />
          <span><b>{name}</b><small>{note}</small></span>
          <em>{price}</em>
        </label>
      ))}
      <i aria-hidden="true" />
    </fieldset>
  );
}
