export function dock(root) {
  const buttons = [...root.querySelectorAll("button")];
  const move = (event) => {
    if (event.pointerType === "touch") return;
    root.setAttribute("data-near", "");
    for (const button of buttons) {
      const box = button.getBoundingClientRect();
      const far = Math.abs(event.clientX - box.left - box.width / 2) / (box.height * 2.4);
      button.style.setProperty("--near", far < 1 ? ((Math.cos(far * Math.PI) + 1) / 2).toFixed(3) : 0);
    }
  };
  const leave = () => {
    root.removeAttribute("data-near");
    for (const button of buttons) button.style.setProperty("--near", 0);
  };
  const press = (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    button.removeAttribute("data-hop");
    void button.offsetWidth;
    button.setAttribute("data-hop", "");
  };
  root.addEventListener("pointermove", move);
  root.addEventListener("pointerleave", leave);
  root.addEventListener("click", press);
  return () => {
    root.removeEventListener("pointermove", move);
    root.removeEventListener("pointerleave", leave);
    root.removeEventListener("click", press);
  };
}
