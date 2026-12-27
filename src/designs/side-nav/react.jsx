import { useEffect, useRef } from "react";
import { sideNav } from "./side-nav.js";
import "./side-nav.css";

/** `links` is a list of { name, href, icon, count }. An icon is an <svg> with a 20 by 20 box. */
export function SideNav({ links, current, label = "Main" }) {
  const root = useRef(null);
  const nav = useRef(null);
  useEffect(() => (nav.current = sideNav(root.current)), []);
  useEffect(() => nav.current?.place(), [current]);
  return (
    <nav ref={root} className="dh-sidenav" aria-label={label}>
      <span className="dh-sidenav-mark" aria-hidden="true" />
      {links.map(({ name, href, icon, count }) => (
        <a key={href} href={href} aria-current={href === current ? "page" : undefined}>
          {icon}
          {name}
          {count > 0 && <b>{count}</b>}
        </a>
      ))}
    </nav>
  );
}
