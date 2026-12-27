import { useEffect, useRef } from "react";
import { dateRange } from "./date-range.js";
import "./date-range.css";

const arrow = (d) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

/** `from` and `to` are days such as "2027-03-11". `onChange` gets two dates once a stretch has been picked. */
export function DateRange({ from, to, locale = "en-GB", onChange, onBook }) {
  const root = useRef(null);
  const latest = useRef(onChange);
  latest.current = onChange;
  useEffect(() => {
    const element = root.current;
    const stop = dateRange(element, { locale });
    const change = (event) => latest.current?.(event.detail.from, event.detail.to);
    element.addEventListener("change", change);
    return () => {
      element.removeEventListener("change", change);
      stop();
    };
  }, [locale]);
  return (
    <div ref={root} className="dh-dates" data-from={from} data-to={to}>
      <header>
        <strong aria-live="polite" />
        <button type="button" data-by="-1" aria-label="Month before">{arrow("m11.8 5.5-4.5 4.5 4.5 4.5")}</button>
        <button type="button" data-by="1" aria-label="Month after">{arrow("m8.2 5.5 4.5 4.5-4.5 4.5")}</button>
      </header>
      <div className="dh-dates-week" aria-hidden="true">{["M", "T", "W", "T", "F", "S", "S"].map((day, n) => <span key={n}>{day}</span>)}</div>
      <div className="dh-dates-grid" />
      <footer>
        <span className="dh-dates-said" />
        <button type="button" className="dh-dates-go" onClick={onBook}>Book <b /> nights</button>
      </footer>
    </div>
  );
}
