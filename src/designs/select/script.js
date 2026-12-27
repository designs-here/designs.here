export function selectBox(root, { onChange } = {}) {
  const button = root.querySelector("button");
  const list = root.querySelector("ul");
  const field = root.querySelector('input[type="hidden"]');
  const options = [...list.children];
  const nameOf = (option) => option.querySelector("span").textContent;
  let lit = 0;
  let typed = "";
  let timer = 0;
  root.style.setProperty("--many", options.length);

  const chosen = () => Math.max(0, options.findIndex((option) => option.getAttribute("aria-selected") === "true"));
  const isOpen = () => list.hasAttribute("data-on");
  const light = (index) => {
    lit = Math.max(0, Math.min(options.length - 1, index));
    options.forEach((option, n) => option.toggleAttribute("data-lit", n === lit));
    button.setAttribute("aria-activedescendant", options[lit].id);
  };
  const open = () => {
    root.style.setProperty("--at", chosen());
    light(chosen());
    list.setAttribute("data-on", "");
    button.setAttribute("aria-expanded", "true");
  };
  const close = () => {
    list.removeAttribute("data-on");
    button.setAttribute("aria-expanded", "false");
    button.removeAttribute("aria-activedescendant");
  };
  const pick = (index) => {
    const option = options[index];
    const changed = index !== chosen();
    options.forEach((other) => other.setAttribute("aria-selected", String(other === option)));
    button.querySelector("img")?.setAttribute("src", option.querySelector("img").getAttribute("src"));
    button.querySelector("span").textContent = nameOf(option);
    if (field) field.value = option.dataset.value ?? nameOf(option);
    // It closes back onto the button from the row that was picked.
    root.style.setProperty("--at", index);
    close();
    if (changed) onChange?.(option.dataset.value ?? nameOf(option));
  };
  const press = () => {
    button.focus({ preventScroll: true }); // Safari doesn’t focus a button that is clicked, and the keys need it.
    if (isOpen()) close();
    else open();
  };
  const key = (event) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step || event.key === "Home" || event.key === "End") {
      event.preventDefault();
      if (!isOpen()) return open();
      return light(event.key === "Home" ? 0 : event.key === "End" ? options.length - 1 : lit + step);
    }
    if (event.key === "Escape" || event.key === "Tab") return close();
    if ((event.key === "Enter" || event.key === " ") && isOpen()) {
      event.preventDefault();
      return pick(lit);
    }
    // Typing the start of a name goes to it.
    if (event.key.length !== 1 || event.metaKey || event.ctrlKey || event.key === " ") return;
    clearTimeout(timer);
    typed += event.key.toLowerCase();
    timer = setTimeout(() => (typed = ""), 600);
    const found = options.findIndex((option) => nameOf(option).toLowerCase().startsWith(typed));
    if (found < 0) return;
    if (!isOpen()) open();
    light(found);
  };
  const over = (event) => {
    const index = options.indexOf(event.target.closest("li"));
    if (index >= 0) light(index);
  };
  const click = (event) => {
    const index = options.indexOf(event.target.closest("li"));
    if (index < 0) return;
    pick(index);
    button.focus({ preventScroll: true });
  };
  const away = (event) => {
    if (!root.contains(event.target)) close();
  };
  root.style.setProperty("--at", chosen());
  if (root.hasAttribute("data-open")) open(); // Start with it open.
  button.addEventListener("click", press);
  button.addEventListener("keydown", key);
  list.addEventListener("pointermove", over);
  list.addEventListener("click", click);
  document.addEventListener("pointerdown", away);
  return () => {
    clearTimeout(timer);
    button.removeEventListener("click", press);
    button.removeEventListener("keydown", key);
    list.removeEventListener("pointermove", over);
    list.removeEventListener("click", click);
    document.removeEventListener("pointerdown", away);
  };
}
