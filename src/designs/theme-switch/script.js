export function themeSwitch(button, { onChange } = {}) {
  const press = () => {
    const dark = button.getAttribute("aria-checked") !== "true";
    button.setAttribute("aria-checked", String(dark));
    onChange?.(dark);
  };
  button.addEventListener("click", press);
  return () => button.removeEventListener("click", press);
}
