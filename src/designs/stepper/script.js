// `go(2)` moves it to the third stop. The words above come from each stop's data-title and data-note.
export function stepper(root, { onChange } = {}) {
  const stops = [...root.querySelectorAll("li")];
  const [title, note] = [root.querySelector("h3"), root.querySelector("p")];
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  root.style.setProperty("--stops", stops.length);
  const go = (index, quiet) => {
    const from = Number(root.dataset.at);
    if (index === from && !quiet) return;
    root.dataset.at = index;
    root.style.setProperty("--at", index);
    stops.forEach((stop, n) => {
      stop.toggleAttribute("data-past", n < index);
      if (n === index) stop.setAttribute("aria-current", "step");
      else stop.removeAttribute("aria-current");
    });
    title.textContent = stops[index].dataset.title;
    note.textContent = stops[index].dataset.note;
    if (quiet) return;
    const way = index > from ? 1 : -1;
    if (!calm.matches) {
      [title, note].forEach((line, n) =>
        line.animate([{ opacity: 0, filter: "blur(5px)", transform: `translateX(${way * 0.6}em)` }, { opacity: 1, filter: "none", transform: "none" }], { duration: 460, delay: 120 + n * 50, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" }),
      );
    }
    onChange?.(index);
  };
  const click = (event) => {
    const index = stops.indexOf(event.target.closest("li"));
    if (index >= 0) go(index);
  };
  root.addEventListener("click", click);
  go(Number(root.dataset.at), true);
  const stop = () => root.removeEventListener("click", click);
  stop.go = go;
  return stop;
}
