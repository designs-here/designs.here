import "./notice.css";

const marks = {
  good: ["m6 10.300 2.800 2.800 5.200-5.800"],
  careful: ["M10 5.800V10l2.800 1.800"],
  bad: ["m7 7 6 6", "m13 7-6 6"],
};

/** `kind` is "good", "careful" or "bad". A link inside sits at the end, in grey. */
export function Notice({ kind = "good", children }) {
  return (
    <p className="dh-notice" data-kind={kind} role={kind === "bad" ? "alert" : "status"}>
      <svg viewBox="0 0 20 20" aria-hidden="true">{marks[kind].map((d) => <path key={d} pathLength="1" d={d} />)}</svg>
      {children}
    </p>
  );
}
