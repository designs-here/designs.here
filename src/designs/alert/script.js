// Anything with data-close puts it away. With `data-demo` it comes back by itself a moment later.
export function alertBox(root, { onClose } = {}) {
  let timer = 0;
  const click = (event) => {
    if (!event.target.closest("[data-close]")) return;
    root.setAttribute("data-closing", "");
    timer = setTimeout(() => {
      if (root.hasAttribute("data-demo")) {
        timer = setTimeout(() => root.removeAttribute("data-closing"), 900);
        return;
      }
      root.hidden = true;
      onClose?.();
    }, 420);
  };
  root.addEventListener("click", click);
  return () => {
    clearTimeout(timer);
    root.removeEventListener("click", click);
  };
}
