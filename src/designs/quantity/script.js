export function quantity(root, { onChange } = {}) {
  const [less, more] = root.querySelectorAll("button");
  const output = root.querySelector("output");
  const min = Number(root.dataset.min ?? 0);
  const max = Number(root.dataset.max ?? Infinity);
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let value = Number(output.textContent);
  const set = (next) => {
    const up = next > value;
    value = next;
    const old = output.lastElementChild;
    const fresh = document.createElement("span");
    fresh.textContent = value;
    output.append(fresh);
    less.disabled = value <= min;
    more.disabled = value >= max;
    if (still.matches) return old.remove();
    // The new number comes from below when it is higher, from above when it is lower.
    const way = up ? 1 : -1;
    const timing = { duration: 320, easing: "cubic-bezier(0.23, 1, 0.32, 1)" };
    fresh.animate([{ translate: `0 ${way * 110}%` }, { translate: "0 0" }], timing);
    old.animate([{ translate: "0 0" }, { translate: `0 ${way * -110}%` }], timing).finished.then(() => old.remove(), () => old.remove());
    root.dataset.lean = up ? "up" : "down";
    setTimeout(() => root.removeAttribute("data-lean"), 90);
  };
  const step = (by) => () => {
    set(value + by);
    onChange?.(value);
  };
  const down = step(-1);
  const up = step(1);
  less.addEventListener("click", down);
  more.addEventListener("click", up);
  return () => {
    less.removeEventListener("click", down);
    more.removeEventListener("click", up);
  };
}
