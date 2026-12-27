export function toaster(root, { stay = 5000 } = {}) {
  const list = root.querySelector("ol");
  const start = list.innerHTML;
  const timers = new Set();
  const actions = new WeakMap(); // What each toast's button does.
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let held = null;

  const later = (work, wait) => {
    const timer = setTimeout(() => (timers.delete(timer), work()), wait);
    timers.add(timer);
  };
  function arrange() {
    const on = [...list.children].filter((item) => !item.hasAttribute("data-gone")).reverse();
    on.forEach((item, back) => {
      item.style.setProperty("--back", Math.min(back, 3));
      item.toggleAttribute("data-under", back > 0);
      item.inert = back > 2;
    });
    list.style.setProperty("--total", Math.min(on.length, 3));
  }
  function drop(item) {
    if (item.hasAttribute("data-gone")) return;
    item.setAttribute("data-gone", "");
    if (!item.style.getPropertyValue("--drag")) item.style.setProperty("--drag", "0px");
    arrange();
    later(() => item.remove(), 260);
  }
  // It waits while anyone is pointing at the stack.
  const cool = (item) => later(() => (list.hasAttribute("data-open") ? cool(item) : drop(item)), stay);

  function fill(item, { title, note = "", action, tone, onAction }) {
    const [strong, span] = item.querySelectorAll("strong, span");
    strong.textContent = title;
    span.textContent = note;
    span.hidden = !note;
    item.dataset.tone = tone ?? "";
    const button = item.querySelector("button");
    button.hidden = !action;
    button.textContent = action ?? "";
    actions.set(item, onAction);
  }
  // Show one: const { show } = toaster(root); const toast = show({ title: "Sending…", tone: "busy" })
  // Change it when the work is done: toast.become({ title: "Sent", tone: "good", action: "Undo" })
  function show(words) {
    const item = document.createElement("li");
    item.innerHTML = '<b></b><p><strong></strong><span></span></p><button type="button"></button>';
    fill(item, words);
    list.append(item);
    arrange();
    if (words.tone !== "busy") cool(item);
    return {
      close: () => drop(item),
      become(next) {
        fill(item, next);
        cool(item);
        if (!calm.matches) item.querySelector("p").animate([{ opacity: 0, filter: "blur(4px)", transform: "translateY(4px)" }, { opacity: 1, filter: "none", transform: "none" }], { duration: 320, easing: "cubic-bezier(.22,1,.36,1)" });
        if (!calm.matches) item.querySelector("b").animate([{ scale: 0.6 }, { scale: 1 }], { duration: 380, easing: "cubic-bezier(.34,1.56,.64,1)" });
      },
    };
  }

  const open = () => list.setAttribute("data-open", "");
  const close = () => !held && list.removeAttribute("data-open");
  const down = (event) => {
    const item = event.target.closest("li");
    if (!item || event.target.closest("button")) return;
    held = { item, x: event.clientX, time: event.timeStamp };
    item.setPointerCapture(event.pointerId);
    item.setAttribute("data-held", "");
  };
  const move = (event) => held && held.item.style.setProperty("--drag", event.clientX - held.x + "px");
  const up = (event) => {
    if (!held) return;
    const { item, x, time } = held;
    held = null;
    item.removeAttribute("data-held");
    const far = event.clientX - x;
    const flick = Math.abs(far) / (event.timeStamp - time) > 0.45;
    if (Math.abs(far) > item.offsetWidth * 0.35 || (flick && Math.abs(far) > 12)) {
      item.style.setProperty("--drag", Math.sign(far) * item.offsetWidth + "px");
      drop(item);
    } else item.style.setProperty("--drag", "0px");
  };
  const act = (event) => {
    const item = event.target.closest("li button")?.closest("li");
    if (!item) return;
    actions.get(item)?.();
    drop(item);
  };
  const again = () => {
    const toast = show({ title: "Sending invoice…", note: "Halden Studio, £1,240", tone: "busy" });
    later(() => toast.become({ title: "Invoice sent", note: "Halden Studio, £1,240", tone: "good", action: "Undo" }), 1500);
  };

  const button = root.querySelector(".dh-toaster-try");
  button?.addEventListener("click", again);
  list.addEventListener("pointerenter", open);
  list.addEventListener("pointerleave", close);
  list.addEventListener("focusin", open);
  list.addEventListener("focusout", close);
  list.addEventListener("pointerdown", down);
  list.addEventListener("pointermove", move);
  list.addEventListener("pointerup", up);
  list.addEventListener("pointercancel", up);
  list.addEventListener("click", act);
  arrange();
  const stop = () => {
    timers.forEach(clearTimeout);
    button?.removeEventListener("click", again);
    list.removeEventListener("pointerenter", open);
    list.removeEventListener("pointerleave", close);
    list.removeEventListener("focusin", open);
    list.removeEventListener("focusout", close);
    list.removeEventListener("pointerdown", down);
    list.removeEventListener("pointermove", move);
    list.removeEventListener("pointerup", up);
    list.removeEventListener("pointercancel", up);
    list.removeEventListener("click", act);
    list.innerHTML = start;
  };
  stop.show = show;
  return stop;
}
