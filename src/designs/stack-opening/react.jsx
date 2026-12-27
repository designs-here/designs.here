import { useEffect, useRef } from "react";
import { stackOpening } from "./stack-opening.js";
import "./stack-opening.css";

/** `pile` is four photos that land first, and `photo` is the one that opens. `lines` are the lines of the headline.
 *  Plays when it appears, and again on a "play" event. */
export function StackOpening({ pile, photo, lines, action, href }) {
  const root = useRef(null);
  useEffect(() => stackOpening(root.current), []);
  return (
    <section ref={root} className="dh-pile">
      <div className="dh-pile-pile" aria-hidden="true">{pile.map((src) => <img key={src} src={src} alt="" />)}</div>
      <div className="dh-pile-screen"><img src={photo} alt="" /></div>
      <p className="dh-pile-count" aria-hidden="true">0</p>
      <div className="dh-pile-words">
        <h1>{lines.map((line) => <span key={line}>{line}</span>)}</h1>
        <a href={href}>{action}</a>
      </div>
    </section>
  );
}
