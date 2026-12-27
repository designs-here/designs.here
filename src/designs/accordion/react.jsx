import { useId } from "react";
import "./accordion.css";

/** `items` is a list of { question, answer }. One is open at a time. */
export function Accordion({ items, open = -1 }) {
  const name = useId();
  return (
    <div className="dh-accordion">
      {items.map(({ question, answer }, n) => (
        <details key={question} name={name} open={n === open}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
