import { useEffect, useId, useRef } from "react";
import { mobileNav } from "./mobile-nav.js";
import "./mobile-nav.css";

/** `links` is a list of { name, href }. What you put inside is the page behind the menu. To fill a screen, give the root a height of 100dvh and square corners. */
export function MobileNav({ name, links, children }) {
  const root = useRef(null);
  const id = useId();
  useEffect(() => mobileNav(root.current), []);
  return (
    <div ref={root} className="dh-mobile">
      <header>
        <b>{name}</b>
        <button type="button" aria-expanded="false" aria-controls={id} aria-label="Menu"><i /><i /></button>
      </header>
      <nav id={id} aria-label="Main">
        {links.map((link) => <a key={link.href} href={link.href}><span>{link.name}</span></a>)}
      </nav>
      <main>{children}</main>
    </div>
  );
}
