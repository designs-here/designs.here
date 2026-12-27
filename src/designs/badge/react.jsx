import "./badge.css";

/** `tone` is "green", "amber", "red" or "blue". Leave it out for a plain one. */
export function Badge({ tone, children }) {
  return <span className={tone ? `dh-badge dh-badge--${tone}` : "dh-badge"}>{children}</span>;
}
