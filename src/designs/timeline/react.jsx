import { useEffect, useRef } from "react";
import { dayTimeline } from "./timeline.js";
import "./timeline.css";

/** `parts` is a list of { from, to, name, where, colour }, with times such as "09:30". It follows the clock, unless you give it a `now`. */
export function Timeline({ parts, now }) {
  const root = useRef(null);
  useEffect(() => dayTimeline(root.current), [parts, now]);
  return (
    <ol ref={root} className="dh-day" data-now={now}>
      {parts.map(({ from, to, name, where, colour }) => (
        <li key={from} data-from={from} data-to={to} style={{ "--c": colour }}>
          <time>{from}</time>
          <div><b>{name}</b><span>{where}</span></div>
        </li>
      ))}
    </ol>
  );
}
