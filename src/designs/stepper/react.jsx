import { useEffect, useRef } from "react";
import { stepper } from "./stepper.js";
import "./stepper.css";

/** `stops` is a list of { name, title, note }. `at` is the one it has reached, counting from 0. */
export function Stepper({ stops, at = 0 }) {
  const root = useRef(null);
  const road = useRef(null);
  const first = useRef(at);
  useEffect(() => (road.current = stepper(root.current)), []);
  useEffect(() => road.current?.go(at), [at]);
  return (
    <div ref={root} className="dh-route" data-at={first.current}>
      <h3 />
      <p />
      <ol>
        {stops.map(({ name, title, note }) => (
          <li key={name} data-title={title} data-note={note}><button type="button">{name}</button></li>
        ))}
      </ol>
    </div>
  );
}
