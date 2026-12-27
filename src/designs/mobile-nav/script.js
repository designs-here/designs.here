export function mobileNav(root) {
  const button = root.querySelector("button");
  const set = (open) => {
    root.toggleAttribute("data-open", open);
    button.setAttribute("aria-expanded", String(open));
  };
  const click = (event) => {
    if (button.contains(event.target)) set(!root.hasAttribute("data-open"));
    else if (event.target.closest("nav a")) set(false);
  };
  // On the document, because Safari doesn’t focus a button that is clicked.
  const key = (event) => {
    if (event.key !== "Escape" || !root.hasAttribute("data-open")) return;
    set(false);
    button.focus({ preventScroll: true });
  };
  root.addEventListener("click", click);
  document.addEventListener("keydown", key);
  return () => {
    root.removeEventListener("click", click);
    document.removeEventListener("keydown", key);
  };
}
