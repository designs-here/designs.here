export function tabs(root, { onChange } = {}) {
  const all = [...root.querySelectorAll('[role="tab"]')];
  const sheets = [...root.querySelectorAll('[role="tabpanel"]')];
  const line = root.querySelector('[role="tablist"] i');
  const place = () => {
    const tab = all.find((item) => item.getAttribute("aria-selected") === "true");
    line.style.setProperty("--x", tab.offsetLeft + "px");
    line.style.setProperty("--wide", tab.offsetWidth + "px");
  };
  const pick = (index, focus) => {
    line.setAttribute("data-ready", ""); // From here on it slides. Before that it just appears.
    all.forEach((tab, n) => {
      tab.setAttribute("aria-selected", String(n === index));
      tab.tabIndex = n === index ? 0 : -1;
      sheets[n].hidden = n !== index;
    });
    place();
    if (focus) all[index].focus();
    onChange?.(index);
  };
  const click = (event) => {
    const index = all.indexOf(event.target.closest('[role="tab"]'));
    if (index >= 0) pick(index);
  };
  const key = (event) => {
    const by = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    const index = all.indexOf(event.target);
    if (by && index >= 0) pick((index + by + all.length) % all.length, true);
  };
  const watcher = new ResizeObserver(place);
  watcher.observe(root);
  root.addEventListener("click", click);
  root.addEventListener("keydown", key);
  return () => {
    watcher.disconnect();
    root.removeEventListener("click", click);
    root.removeEventListener("keydown", key);
  };
}
