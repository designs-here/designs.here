import "./breadcrumbs.css";

/** `path` is a list of { name, href }, from the top down. Everything but the ends is folded away. */
export function Breadcrumbs({ path }) {
  const first = path[0];
  const last = path[path.length - 1];
  const middle = path.slice(1, -1);
  return (
    <nav className="dh-crumbs" aria-label="Breadcrumb">
      <a href={first.href}>{first.name}</a>
      {middle.length > 0 && (
        <span className="dh-crumbs-fold" tabIndex={0}>
          <span className="dh-crumbs-dots" aria-hidden="true"><i /><i /><i /></span>
          <span className="dh-crumbs-more">
            <span>{middle.map(({ name, href }) => <a key={href} href={href}>{name}</a>)}</span>
          </span>
        </span>
      )}
      <a href={last.href} aria-current="page">{last.name}</a>
    </nav>
  );
}
