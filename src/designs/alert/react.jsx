import { useEffect, useRef } from "react";
import { alertBox } from "./alert.js";
import "./alert.css";

/** `picture` goes at the top, if there is one. `onClose` runs once it has folded away. */
export function Alert({ picture, title, children, action, onAction, close = "Later", onClose }) {
  const root = useRef(null);
  const latest = useRef(onClose);
  latest.current = onClose;
  useEffect(() => alertBox(root.current, { onClose: () => latest.current?.() }), []);
  return (
    <div ref={root} className="dh-alert" role="alert">
      <div>
        {picture}
        <h3>{title}</h3>
        <p>{children}</p>
        <footer>
          <button type="button" data-close>{close}</button>
          <button type="button" onClick={onAction}>{action}</button>
        </footer>
      </div>
    </div>
  );
}

/** The bank card in the picture. */
export function BankCard({ ending, until }) {
  return <span className="dh-alert-card" aria-hidden="true"><i /><b>{ending}</b><b>{until}</b></span>;
}
