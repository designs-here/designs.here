// `place()` puts the mark under the current link. A click does it by itself; call it when the page changed
// some other way.
export function sideNav(root) {
  const mark = root.querySelector(".dh-sidenav-mark");
  let last = null;
  const place = () => {
    const link = root.querySelector("[aria-current]");
    if (!link) return;
    if (last !== null && link.offsetTop !== last) mark.dataset.way = link.offsetTop > last ? "down" : "up";
    last = link.offsetTop;
    mark.style.setProperty("--top", link.offsetTop + "px");
    mark.style.setProperty("--bottom", root.clientHeight - link.offsetTop - link.offsetHeight + "px");
  };
  const click = (event) => {
    const link = event.target.closest("a");
    if (!link) return;
    root.querySelector("[aria-current]")?.removeAttribute("aria-current");
    link.setAttribute("aria-current", "page");
    place();
  };
  const watcher = new ResizeObserver(place);
  watcher.observe(root);
  root.addEventListener("click", click);
  const stop = () => {
    watcher.disconnect();
    root.removeEventListener("click", click);
  };
  stop.place = place;
  return stop;
}
