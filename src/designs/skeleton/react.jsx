import "./skeleton.css";

/** Wrap your own card. Put its words in a <span> and its picture in a <figure>, and set `loading` while you wait for them.
 *  Before there are any, give it stand-in words of about the right length. */
export function Skeleton({ loading, children }) {
  return (
    <article className="dh-skeleton" data-loading={loading ? "" : undefined} aria-busy={loading}>
      {children}
    </article>
  );
}
