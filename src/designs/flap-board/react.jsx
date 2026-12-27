import { useEffect, useRef } from "react";
import { flapBoard } from "./flap-board.js";
import "./flap-board.css";

/** `rows` is what it says, a line of words for each row, and `widths` is how many flaps each word gets.
 *  Change `rows` and it flips to the new ones. */
export function FlapBoard({ rows, widths }) {
  const root = useRef(null);
  const board = useRef(null);
  const first = useRef(rows);
  const words = rows.join("|");
  useEffect(() => (board.current = flapBoard(root.current)), []);
  useEffect(() => {
    if (words !== first.current.join("|")) board.current?.show(words.split("|"));
  }, [words]);
  return (
    <div ref={root} className="dh-flaps" data-widths={widths.join(" ")} data-next={words}>
      <ol>{first.current.map((row, n) => <li key={n}>{row}</li>)}</ol>
    </div>
  );
}
