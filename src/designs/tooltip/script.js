// One tooltip shared by every button in a toolbar. Its words come from each button's aria-label.
export function tooltips(root) {
  const bubble = root.querySelector(".dh-tips-bubble");
  const buttons = [...root.querySelectorAll("button")];
  let timer = 0;
  const show = (button) => {
    clearTimeout(timer);
    for (const other of buttons) other.toggleAttribute("data-lit", other === button);
    bubble.textContent = button.getAttribute("aria-label");
    const wide = bubble.style.width;
    bubble.style.width = "max-content";
    const size = bubble.offsetWidth + parseFloat(getComputedStyle(bubble).fontSize) * 1.6;
    bubble.style.width = wide;
    bubble.style.setProperty("--wide", size + "px");
    bubble.style.setProperty("--x", button.offsetLeft + button.offsetWidth / 2 - size / 2 + "px");
    if (bubble.hasAttribute("data-on")) return bubble.setAttribute("data-glide", "");
    bubble.removeAttribute("data-glide");
    void bubble.offsetWidth;
    bubble.setAttribute("data-on", "");
  };
  const hide = () => {
    timer = setTimeout(() => {
      bubble.removeAttribute("data-on");
      for (const button of buttons) button.removeAttribute("data-lit");
    }, 140);
  };
  // Start with one showing: data-show="0" is the first.
  if (root.dataset.show) show(buttons[root.dataset.show]);
  const over = (event) => {
    const button = event.target.closest("button");
    if (button) show(button);
  };
  root.addEventListener("pointerover", over);
  root.addEventListener("focusin", over);
  root.addEventListener("pointerleave", hide);
  root.addEventListener("focusout", hide);
  return () => {
    clearTimeout(timer);
    root.removeEventListener("pointerover", over);
    root.removeEventListener("focusin", over);
    root.removeEventListener("pointerleave", hide);
    root.removeEventListener("focusout", hide);
  };
}
