import { useEffect, useRef } from "react";
import { uploadProgress } from "./progress-bar.js";
import "./progress-bar.css";

/** `size` and `done` are in megabytes. `onStop` runs when the cross is pressed. */
export function UploadProgress({ name, photo, size, done, onStop }) {
  const root = useRef(null);
  const bar = useRef(null);
  const latest = useRef(onStop);
  latest.current = onStop;
  useEffect(() => (bar.current = uploadProgress(root.current, { onStop: () => latest.current?.() })), [size]);
  useEffect(() => bar.current?.set(done), [done, size]);
  return (
    <div ref={root} className="dh-progress" data-size={size}>
      <img src={photo} alt="" />
      <div><b>{name}</b><span /></div>
      <button type="button" aria-label="Stop the upload"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 6l8 8M14 6l-8 8" /></svg></button>
      <i role="progressbar" aria-label="Uploading" aria-valuemin={0} aria-valuemax={100} />
      <p><span /><output /></p>
    </div>
  );
}
