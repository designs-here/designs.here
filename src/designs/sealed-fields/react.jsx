import { useEffect, useId, useRef } from "react";
import { sealedFields } from "./sealed-fields.js";
import "./sealed-fields.css";

/** What streams past is at the top of sealed-fields.js. `example` is what the second card starts with. */
export function SealedFields({
  title = "Sealed before it lands.",
  text = "Private details are encrypted as they cross the line. Your servers only ever see the right-hand side.",
  example = "The spare key is under the blue pot",
}) {
  const root = useRef(null);
  const field = useId();
  useEffect(() => sealedFields(root.current), []);
  return (
    <section ref={root} className="dh-sealed">
      <h2>{title}</h2>
      <p className="dh-sealed-intro">{text}</p>
      <div className="dh-sealed-cards">
        <div className="dh-sealed-stream">
          <canvas aria-hidden="true" />
          <p><span>What they type</span> <span>What you keep</span></p>
          <i aria-hidden="true" />
          <input type="range" min="0" max="100" step="0.1" defaultValue="46" aria-label="Where details are encrypted" />
        </div>
        <div className="dh-sealed-try">
          <h3>Try it with your own.</h3>
          <label htmlFor={field}>Something private</label>
          <input id={field} type="text" defaultValue={example} maxLength={60} autoComplete="off" spellCheck={false} />
          <output htmlFor={field} />
          <p>AES-256, worked out in this page. Nothing is sent.</p>
        </div>
        <div className="dh-sealed-open">
          <h3>Only your key opens it.</h3>
          <p role="status" />
          <button type="button">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="8" cy="15.5" r="4" /><path d="m11 12.5 8-8M16 7.5l2.5 2.5M13.5 10l1.5 1.5" /></svg>
            <span>Hold to open</span>
          </button>
        </div>
      </div>
    </section>
  );
}
