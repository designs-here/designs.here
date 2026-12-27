import { useEffect, useRef } from "react";
import { saveButton } from "./save-button.js";
import "./save-button.css";

/** `onSave` does the saving and returns a promise. If it fails, the button says "Try again". */
export function SaveButton({ children = "Save changes", onSave }) {
  const button = useRef(null);
  const latest = useRef(onSave);
  latest.current = onSave;
  useEffect(() => saveButton(button.current, { work: () => latest.current?.() }), []);
  return (
    <button ref={button} className="dh-save" type="button" data-state="idle">
      <i aria-hidden="true">
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path pathLength="1" d="m4.500 10.500 3.600 3.600 7.400-8" /></svg>
      </i>
      <span role="status">{children}</span>
    </button>
  );
}
