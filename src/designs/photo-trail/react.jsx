import { useEffect, useRef } from "react";
import { photoTrail } from "./photo-trail.js";
import "./photo-trail.css";

/** Six to ten `photos` work best: enough that one has gone before its turn comes round again. */
export function PhotoTrail({ photos, children }) {
  const root = useRef(null);
  useEffect(() => photoTrail(root.current), [photos.join()]);
  return (
    <section ref={root} className="dh-trail">
      <h1>{children}</h1>
      <div aria-hidden="true">{photos.map((photo) => <img key={photo} src={photo} alt="" />)}</div>
    </section>
  );
}
