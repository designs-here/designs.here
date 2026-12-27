export function rollingText(root) {
  const text = root.textContent;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  root.setAttribute("aria-label", text);
  const windows = [...text].map((letter) => {
    const window = document.createElement("span");
    window.setAttribute("aria-hidden", "true");
    for (let n = 0; n < 2; n += 1) window.append(Object.assign(document.createElement("i"), { textContent: letter }));
    return window;
  });
  root.replaceChildren(...windows);

  // Both letters in a window are the same, so once it has rolled it is back where it began.
  const roll = (from) => {
    if (calm.matches) return;
    windows.forEach((window, n) => {
      for (const letter of window.children) {
        letter.getAnimations().forEach((move) => move.cancel());
        letter.animate([{ transform: "none" }, { transform: "translateY(-100%)" }], { duration: 620, delay: Math.abs(n - from) * 28, easing: "cubic-bezier(.5,0,.1,1)" });
      }
    });
  };
  const enter = (event) => {
    if (event.pointerType === "touch") return;
    const at = windows.findIndex((window) => event.clientX < window.getBoundingClientRect().right);
    roll(at < 0 ? windows.length - 1 : at);
  };
  const play = () => roll(0);
  root.addEventListener("pointerenter", enter);
  root.addEventListener("focus", play);
  root.addEventListener("play", play);
  return () => {
    root.removeEventListener("pointerenter", enter);
    root.removeEventListener("focus", play);
    root.removeEventListener("play", play);
    root.textContent = text;
  };
}
