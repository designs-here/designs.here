// Slide to confirm. The knob is a real button, so Enter and Space confirm as well.
export function slideButton(root, { onDone, reset = 2200 } = {}) {
  const knob = root.querySelector(".dh-slide-knob");
  let from = null;
  let timer = 0;
  const room = () => root.clientWidth - root.clientHeight;
  const put = (x) => {
    root.style.setProperty("--at", x + "px");
    root.style.setProperty("--done", room() ? x / room() : 0);
  };
  const finish = () => {
    root.setAttribute("data-free", "");
    root.setAttribute("data-done", "");
    put(room());
    onDone?.();
    root.dispatchEvent(new Event("done", { bubbles: true }));
    if (reset) timer = setTimeout(() => (root.removeAttribute("data-done"), put(0)), reset);
  };
  const down = (event) => {
    if (root.hasAttribute("data-done")) return;
    from = event.clientX;
    root.removeAttribute("data-free");
    knob.setPointerCapture(event.pointerId);
  };
  // A stage may be drawn smaller than life, so the pointer's travel is measured in its own size.
  const scale = () => root.getBoundingClientRect().width / root.offsetWidth || 1;
  const move = (event) => from !== null && put(Math.min(room(), Math.max(0, (event.clientX - from) / scale())));
  const up = (event) => {
    if (from === null) return;
    const far = (event.clientX - from) / scale();
    from = null;
    root.setAttribute("data-free", "");
    if (far > room() * 0.85) finish();
    else put(0);
  };
  const press = (event) => event.detail === 0 && !root.hasAttribute("data-done") && finish();
  const events = { pointerdown: down, pointermove: move, pointerup: up, pointercancel: up, click: press };
  for (const name in events) knob.addEventListener(name, events[name]);
  return () => {
    clearTimeout(timer);
    for (const name in events) knob.removeEventListener(name, events[name]);
  };
}
