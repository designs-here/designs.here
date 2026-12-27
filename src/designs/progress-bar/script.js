// `set(megabytes)` says how much has gone up so far. With `data-demo` it goes by itself, over and over.
export function uploadProgress(root, { onStop } = {}) {
  const [soFar, left] = root.querySelectorAll("span");
  const bar = root.querySelector("i");
  const share = root.querySelector("output");
  const button = root.querySelector("button");
  const size = Number(root.dataset.size);
  let speed = 0;
  let last = null;
  let demo = 0;

  const words = (seconds) => {
    if (!Number.isFinite(seconds)) return "Starting…";
    if (seconds < 2) return "Nearly there";
    if (seconds < 90) return `About ${Math.round(seconds)} seconds left`;
    return `About ${Math.round(seconds / 60)} minutes left`;
  };
  function set(done) {
    const now = performance.now();
    if (last && done > last.done) {
      const fresh = (done - last.done) / ((now - last.now) / 1000);
      speed = speed ? speed * 0.85 + fresh * 0.15 : fresh; // Smoothed, so the time left does not jump about.
    }
    if (!done) speed = 0;
    last = { done, now };
    const at = Math.min(1, done / size);
    root.toggleAttribute("data-done", at === 1);
    root.style.setProperty("--at", at);
    bar.setAttribute("aria-valuenow", Math.round(at * 100));
    share.textContent = `${Math.round(at * 100)}%`;
    soFar.textContent = at === 1 ? `${size} MB` : `${Math.round(done)} MB of ${size} MB`;
    left.textContent = at === 1 ? "Uploaded" : words((size - done) / speed);
  }
  const press = () => {
    clearInterval(demo);
    demo = 0;
    left.textContent = "Stopped";
    onStop?.();
  };
  button.addEventListener("click", press);
  set(0);
  if (root.hasAttribute("data-demo")) {
    let done = 0;
    let wait = 0;
    demo = setInterval(() => {
      if (document.hidden) return;
      if (done >= size) {
        if (++wait < 14) return;
        done = wait = 0;
        return set(0);
      }
      done = Math.min(size, done + size * (0.012 + Math.random() * 0.022));
      set(done);
    }, 200);
  }
  const stop = () => {
    clearInterval(demo);
    button.removeEventListener("click", press);
  };
  stop.set = set;
  return stop;
}
