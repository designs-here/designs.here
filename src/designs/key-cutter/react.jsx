import { useEffect, useId, useRef, useState } from "react";
import { keyCutter } from "./key-cutter.js";
import "./key-cutter.css";

/** What counts as a good password is in needs(), in key-cutter.js. `onSave` gets one once it is good. */
export function KeyCutter({ label = "New password", save = "Save password", start = "", onSave }) {
  const root = useRef(null);
  const id = useId();
  // React writes a field's type again as you type in it, so it has to know which one is wanted.
  const [shown, setShown] = useState(false);
  useEffect(() => keyCutter(root.current), []);
  const send = (event) => {
    event.preventDefault();
    onSave?.(new FormData(event.currentTarget).get("password"));
  };
  return (
    <form ref={root} className="dh-cutter" onSubmit={send}>
      <canvas aria-hidden="true" />
      <label htmlFor={id}>{label}</label>
      <input id={id} type={shown ? "text" : "password"} name="password" defaultValue={start} autoComplete="new-password" spellCheck={false} aria-describedby={`${id}-note`} />
      <button className="dh-cutter-eye" type="button" aria-pressed="false" aria-label="Show the password" onClick={() => setShown(!shown)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12c2.2-4 5.2-6 9-6s6.8 2 9 6c-2.2 4-5.2 6-9 6s-6.8-2-9-6Z" /><circle cx="12" cy="12" r="2.6" /><path className="dh-cutter-off" pathLength="1" d="m5 5 14 14" /></svg>
      </button>
      <p id={`${id}-note`} />
      <button className="dh-cutter-save" type="submit" disabled>{save}</button>
    </form>
  );
}
