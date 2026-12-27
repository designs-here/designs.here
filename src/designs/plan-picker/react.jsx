import { useEffect, useRef } from "react";
import { planPicker } from "./plan-picker.js";
import "./plan-picker.css";

const sign = (d) => <svg viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><path d={d} /></svg>;

/** `monthly` and `yearly` are what one person costs a month. There is a photo for each seat you can add, up to eight. `onStart` gets { people, term }. */
export function PlanPicker({ monthly, yearly, saving, people = 1, photos, currency = "£", onStart }) {
  const root = useRef(null);
  useEffect(() => planPicker(root.current, { currency }), [currency]);
  const start = () => {
    const box = root.current;
    onStart?.({ people: box.querySelectorAll("li:not([data-off])").length, term: box.querySelector('[data-term][aria-pressed="true"]').dataset.term });
  };
  return (
    <div ref={root} className="dh-plan" data-monthly={monthly} data-yearly={yearly} data-people={people}>
      <div className="dh-plan-term" role="group" aria-label="How to pay">
        <button type="button" aria-pressed="true" data-term="monthly">Monthly</button>
        <button type="button" aria-pressed="false" data-term="yearly">Yearly <span>{saving}</span></button>
      </div>
      <p className="dh-plan-price"><b aria-live="polite" /><span /></p>
      <div className="dh-plan-people">
        <ul>{photos.map((photo) => <li key={photo}><img src={photo} alt="" /></li>)}</ul>
        <button type="button" data-by="-1" aria-label="One person fewer">{sign("M5 10h10")}</button>
        <button type="button" data-by="1" aria-label="One more person">{sign("M5 10h10M10 5v10")}</button>
      </div>
      <button type="button" className="dh-plan-go" onClick={start}>Start with <b /> people</button>
    </div>
  );
}
