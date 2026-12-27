import { useEffect, useRef } from "react";
import { promptBox } from "./prompt-box.js";
import "./prompt-box.css";

/** `hints` take turns while the box is empty. `onSend` gets (words, photos, signal); return a promise to show the stop button until it is done. */
export function PromptBox({ hints = ["Ask anything"], label = "Ask anything", onSend }) {
  const form = useRef(null);
  const latest = useRef(onSend);
  latest.current = onSend;
  useEffect(() => promptBox(form.current, { onSend: (...all) => latest.current?.(...all) }), [hints.join()]);
  return (
    <form ref={form} className="dh-ask-box" data-hints={hints.join("|")}>
      <div className="dh-ask-photos" />
      <div className="dh-ask-words"><textarea rows={1} aria-label={label} /><span aria-hidden="true" /></div>
      <div className="dh-ask-bar">
        <label>
          <input type="file" accept="image/*" multiple aria-label="Add photos" />
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4.500v11M4.500 10h11" /></svg>
        </label>
        <button aria-label="Send" disabled>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 15.500v-11M5.300 9.200 10 4.500l4.700 4.700" /></svg>
          <i />
        </button>
      </div>
    </form>
  );
}
