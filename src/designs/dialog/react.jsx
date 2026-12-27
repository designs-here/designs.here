import { useEffect, useId, useRef } from "react";
import { dialog } from "./dialog.js";
import "./dialog.css";

/** `onAnswer` gets "yes", "no", or "" when it was dismissed. `photos` are up to three small pictures for the top. */
export function Dialog({ trigger, title, photos = [], children, yes, no = "Cancel", onAnswer }) {
  const root = useRef(null);
  const latest = useRef(onAnswer);
  latest.current = onAnswer;
  const id = useId();
  useEffect(() => dialog(root.current, { onAnswer: (answer) => latest.current?.(answer) }), []);
  return (
    <div ref={root} className="dh-dialog">
      <button className="dh-dialog-open" type="button">{trigger}</button>
      <dialog aria-labelledby={id}>
        {photos.length > 0 && <div className="dh-dialog-photos" aria-hidden="true">{photos.map((photo) => <img key={photo} src={photo} alt="" />)}</div>}
        <h2 id={id}>{title}</h2>
        <p>{children}</p>
        <form method="dialog">
          <button value="no">{no}</button>
          <button value="yes">{yes}</button>
        </form>
      </dialog>
    </div>
  );
}
