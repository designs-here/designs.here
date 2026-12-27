import { useEffect, useRef } from "react";
import { dock } from "./dock.js";
import "./dock.css";

/** `apps` is a list of { name, icon, onOpen }. An icon is an <svg> with a 24 by 24 box, or an <img> to fill the whole button. */
export function Dock({ apps, label = "Apps" }) {
  const root = useRef(null);
  useEffect(() => dock(root.current), []);
  return (
    <div ref={root} className="dh-dock" role="toolbar" aria-label={label}>
      {apps.map(({ name, icon, onOpen }) => (
        <button key={name} type="button" aria-label={name} onClick={onOpen}>{icon}</button>
      ))}
    </div>
  );
}
