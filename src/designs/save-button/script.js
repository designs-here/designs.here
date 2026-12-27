// `work` does the saving and returns a promise. If it fails, the button says so and can be pressed again.
export function saveButton(button, { work = () => new Promise((done) => setTimeout(done, 1400)), words = { idle: button.querySelector("span").textContent, saving: "Saving…", saved: "Saved", failed: "Try again" }, stay = 1800 } = {}) {
  const line = button.querySelector("span");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let timer = 0;
  let over = false;

  function say(state) {
    if (over) return;
    const from = button.offsetWidth;
    // A failure looks like the start again, with different words.
    button.dataset.state = state === "failed" ? "idle" : state;
    line.textContent = words[state];
    const to = button.offsetWidth;
    if (calm.matches) return;
    const timing = { duration: 380, easing: "cubic-bezier(.22,1,.36,1)" };
    button.animate([{ width: from + "px" }, { width: to + "px" }], timing);
    line.animate([{ opacity: 0, filter: "blur(4px)", transform: "translateY(.4em)" }, { opacity: 1, filter: "none", transform: "none" }], timing);
  }
  const press = async () => {
    if (button.dataset.state !== "idle") return;
    say("saving");
    button.setAttribute("aria-busy", "true");
    let went = "saved";
    try {
      await work();
    } catch {
      went = "failed";
    }
    button.removeAttribute("aria-busy");
    say(went);
    if (went === "saved") timer = setTimeout(() => say("idle"), stay);
  };
  button.addEventListener("click", press);
  return () => {
    over = true;
    clearTimeout(timer);
    button.removeEventListener("click", press);
  };
}
