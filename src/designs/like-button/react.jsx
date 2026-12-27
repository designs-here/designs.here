import { useEffect, useRef } from "react";
import { likeButton } from "./like-button.js";
import "./like-button.css";

/** `count` is the number of likes without yours. */
export function LikeButton({ count = 0, onChange }) {
  const button = useRef(null);
  const latest = useRef(onChange);
  latest.current = onChange;
  useEffect(() => likeButton(button.current, { onChange: (liked) => latest.current?.(liked) }), [count]);
  return (
    <button ref={button} className="dh-like" type="button" aria-pressed="false" aria-label="Like" data-count={count}>
      <span className="dh-like-heart">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 20.3C7.300 16.800 3.300 13.300 3.300 9.100c0-2.700 2-4.600 4.500-4.600 1.700 0 3.200.8 4.200 2.300 1-1.500 2.500-2.300 4.200-2.300 2.500 0 4.500 1.900 4.500 4.600 0 4.200-4 7.700-8.700 11.200Z" />
        </svg>
        <i />
      </span>
      <span className="dh-like-count"><span /><span /></span>
    </button>
  );
}
