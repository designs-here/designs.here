// Hold a button to confirm. Works with a pointer, and by holding Space or Enter.
// `onDone` runs once it has filled. Without it, the root sends a "done" event.
export function holdButton(button, { time = 1100, done = "Deleted", onDone } = {}) {
  const word = button.querySelector(".dh-hold-done");
  let timer = 0;
  button.style.setProperty("--time", time + "ms");
  const finish = () => {
    button.removeAttribute("data-held");
    button.setAttribute("data-done", "");
    word.textContent = done;
    onDone?.();
    button.dispatchEvent(new Event("done", { bubbles: true }));
    timer = setTimeout(() => {
      button.removeAttribute("data-done");
      word.textContent = "";
    }, 1800);
  };
  const press = () => {
    if (button.hasAttribute("data-held") || button.hasAttribute("data-done")) return;
    button.setAttribute("data-held", "");
    timer = setTimeout(finish, time);
  };
  const release = () => {
    if (!button.hasAttribute("data-held")) return;
    clearTimeout(timer);
    button.removeAttribute("data-held");
  };
  const key = (event) => {
    if (event.key !== " " && event.key !== "Enter") return;
    event.preventDefault();
    if (event.type === "keydown") press();
    else release();
  };
  const events = { pointerdown: press, pointerup: release, pointerleave: release, pointercancel: release, blur: release, keydown: key, keyup: key };
  for (const name in events) button.addEventListener(name, events[name]);
  return () => {
    clearTimeout(timer);
    for (const name in events) button.removeEventListener(name, events[name]);
  };
}
