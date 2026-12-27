export function pagination(root, { onChange } = {}) {
  const pick = (button) => {
    for (const other of root.querySelectorAll("button")) other.removeAttribute("aria-current");
    button.setAttribute("aria-current", "page");
    onChange?.(Number(button.dataset.to));
  };
  const click = (event) => {
    const button = event.target.closest("button");
    if (button) pick(button);
  };
  const key = (event) => {
    const next = { ArrowRight: "nextElementSibling", ArrowLeft: "previousElementSibling" }[event.key];
    const button = next && event.target[next];
    if (!button) return;
    button.focus();
    pick(button);
  };
  root.addEventListener("click", click);
  root.addEventListener("keydown", key);
  return () => {
    root.removeEventListener("click", click);
    root.removeEventListener("keydown", key);
  };
}
