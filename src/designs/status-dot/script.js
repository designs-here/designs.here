const STATES = [["good", "All systems normal"], ["slow", "Uploads are slow"], ["down", "Uploads are down, we’re on it"], ["off", "Checks are paused"]];

// `set("down", "Uploads are down")` changes it. As a button, a press moves on to the next of `states`.
export function statusDot(root, { states = STATES } = {}) {
  const word = root.querySelector("span");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const set = (state, words) => {
    if (words === word.textContent) return;
    const from = root.offsetWidth;
    root.dataset.state = state;
    word.textContent = words;
    if (calm.matches) return;
    const timing = { duration: 420, easing: "cubic-bezier(.22,1,.36,1)" };
    root.animate([{ width: from + "px" }, { width: root.offsetWidth + "px" }], timing);
    word.animate([{ opacity: 0, filter: "blur(5px)" }, { opacity: 1, filter: "none" }], timing);
  };
  const next = () => {
    const at = states.findIndex(([state]) => state === root.dataset.state);
    set(...states[(at + 1) % states.length]);
  };
  if (root.matches("button")) root.addEventListener("click", next);
  const stop = () => root.removeEventListener("click", next);
  stop.set = set;
  return stop;
}
