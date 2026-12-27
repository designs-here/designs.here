import { useEffect, useRef } from "react";
import { curtainOpening } from "./curtain-opening.js";
import "./curtain-opening.css";

/** `words` go by before it lifts. What you put inside is the page behind it. Send the root a "play" event to see it again. */
export function CurtainOpening({ words = ["Hello", "Olá", "Hej", "Ciao", "Salut", "Hello"], children }) {
  const root = useRef(null);
  useEffect(() => curtainOpening(root.current), [words.join()]);
  return (
    <section ref={root} className="dh-curtain" data-words={words.join("|")}>
      <div className="dh-curtain-page">{children}</div>
      <div className="dh-curtain-cloth" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0H100V0Q50 0 0 0Z" /></svg>
        <p />
      </div>
    </section>
  );
}
