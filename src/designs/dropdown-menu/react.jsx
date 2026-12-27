import { useEffect, useRef } from "react";
import { dropdownMenu } from "./dropdown-menu.js";
import "./dropdown-menu.css";

const icon = (d) => <svg viewBox="0 0 20 20" aria-hidden="true"><path d={d} /></svg>;

/** `items` is a list of { name, icon, hint, bad, onPick }. Leave a null where you want a line. Give an item
 *  `more`, a list of { name, photo, onPick }, and it opens a second page. */
export function DropdownMenu({ label = "Options", items }) {
  const root = useRef(null);
  useEffect(() => dropdownMenu(root.current), []);
  const deeper = items.filter((item) => item?.more);
  return (
    <div ref={root} className="dh-menu">
      <button type="button" className="dh-menu-dots" aria-label={label} aria-haspopup="menu" aria-expanded="false">
        <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><circle cx="4.500" cy="10" r="1.500" /><circle cx="10" cy="10" r="1.500" /><circle cx="15.500" cy="10" r="1.500" /></svg>
      </button>
      <div className="dh-menu-panel">
        <div className="dh-menu-list" role="menu" aria-label={label}>
          {items.map((item, n) =>
            item ? (
              <button key={item.name} type="button" role="menuitem" className={item.bad ? "dh-menu-bad" : undefined} data-to={item.more && item.name} aria-haspopup={item.more && "menu"} onClick={item.onPick}>
                {item.icon}
                {item.name}
                {item.hint && <kbd>{item.hint}</kbd>}
                {item.more && <svg className="dh-menu-arrow" viewBox="0 0 20 20" aria-hidden="true"><path d="m8.200 6 4 4-4 4" /></svg>}
              </button>
            ) : (
              <hr key={n} />
            ),
          )}
        </div>
        {deeper.map((item) => (
          <div key={item.name} className="dh-menu-list" role="menu" aria-label={item.name} data-level={item.name}>
            <button type="button" role="menuitem" data-back>{icon("m11.800 6-4 4 4 4")}{item.name}</button>
            <hr />
            {item.more.map(({ name, photo, onPick }) => (
              <button key={name} type="button" role="menuitem" onClick={onPick}>
                {photo && <i style={{ background: `url(${photo}) center / cover` }} />}
                {name}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** The card it sits on in the picture. */
export function Album({ photo, name, note, children }) {
  return (
    <div className="dh-album">
      <img src={photo} alt="" />
      <p><strong>{name}</strong><span>{note}</span></p>
      {children}
    </div>
  );
}
