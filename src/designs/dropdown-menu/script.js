export function dropdownMenu(root) {
  const dots = root.querySelector(".dh-menu-dots");
  const lists = [...root.querySelectorAll(".dh-menu-list")];
  const current = () => lists.find((list) => (list.dataset.level ?? "") === (root.dataset.at ?? ""));
  const items = () => [...current().querySelectorAll("button")];

  // The cut follows the height of whichever list is showing.
  const fit = () => {
    lists.forEach((list) => list.toggleAttribute("data-on", list === current()));
    root.style.setProperty("--tall", current().offsetHeight + "px");
  };
  function open(focus) {
    root.setAttribute("data-open", "");
    dots.setAttribute("aria-expanded", "true");
    fit();
    (focus ? items()[0] : dots).focus({ preventScroll: true }); // Safari doesn’t focus a button that is clicked, and the keys need it.
  }
  function close(focus) {
    if (!root.hasAttribute("data-open")) return;
    root.removeAttribute("data-open");
    root.removeAttribute("data-at");
    dots.setAttribute("aria-expanded", "false");
    if (focus) dots.focus({ preventScroll: true });
  }
  // The focus goes with the list, so the keys still work after a press.
  function go(level) {
    const from = root.dataset.at;
    level ? (root.dataset.at = level) : root.removeAttribute("data-at");
    fit();
    (level ? items()[1] : root.querySelector(`[data-to="${from}"]`)).focus({ preventScroll: true });
  }

  const press = (event) => {
    const item = event.target.closest("button");
    if (!item) return;
    const keys = event.detail === 0;
    if (item === dots) open(keys);
    else if (item.dataset.to) go(item.dataset.to);
    else if (item.hasAttribute("data-back")) go("");
    else close(true);
  };
  const key = (event) => {
    if (!root.hasAttribute("data-open")) return;
    const all = items();
    const at = all.indexOf(document.activeElement);
    const next = { ArrowDown: at + 1, ArrowUp: at < 0 ? -1 : at - 1, Home: 0, End: -1 }[event.key];
    if (event.key === "Escape") root.dataset.at ? go("") : close(true);
    else if (event.key === "ArrowRight" && all[at]?.dataset.to) go(all[at].dataset.to);
    else if (event.key === "ArrowLeft" && root.dataset.at) go("");
    else if (next !== undefined) all.at(next % all.length).focus({ preventScroll: true });
    else return;
    event.preventDefault();
  };
  const outside = (event) => !root.contains(event.target) && close(false);

  root.addEventListener("click", press);
  root.addEventListener("keydown", key);
  document.addEventListener("pointerdown", outside);
  const sized = new ResizeObserver(fit);
  lists.forEach((list) => sized.observe(list));
  return () => {
    sized.disconnect();
    root.removeEventListener("click", press);
    root.removeEventListener("keydown", key);
    document.removeEventListener("pointerdown", outside);
  };
}
