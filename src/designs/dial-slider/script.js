export function dialSlider(root, { min = -50, max = 50, needle = "#ff4d12", onChange } = {}) {
  const ruler = root.querySelector("canvas");
  const output = root.querySelector("output");
  const tabs = [...root.querySelectorAll("[data-set]")];
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const pen = ruler.getContext("2d");
  const values = Object.fromEntries(tabs.map((tab) => [tab.dataset.set, Number(tab.dataset.value)]));
  let set = tabs.find((tab) => tab.getAttribute("aria-pressed") === "true").dataset.set;
  let at = values[set];
  let speed = 0;
  let goal = at;
  let held = null;
  let running = 0;
  let gap = 9;

  const inRange = (value) => Math.min(max, Math.max(min, value));

  function draw() {
    const wide = ruler.clientWidth;
    const tall = ruler.clientHeight;
    const sharp = Math.min(devicePixelRatio, 2);
    if (ruler.width !== Math.round(wide * sharp)) {
      ruler.width = Math.round(wide * sharp);
      ruler.height = Math.round(tall * sharp);
    }
    const unit = tall / 48;
    gap = 9 * unit;
    pen.setTransform(sharp, 0, 0, sharp, 0, 0);
    pen.clearRect(0, 0, wide, tall);
    pen.lineCap = "round";
    pen.lineWidth = 2 * unit;
    const ink = getComputedStyle(root).color;
    const across = wide / 2 / gap + 1;
    for (let mark = Math.max(min, Math.ceil(at - across)); mark <= Math.min(max, at + across); mark++) {
      const off = mark - at;
      // Marks stretch as they come up to the needle, and the ones you have passed stay dark.
      const near = Math.exp(-(off * off) / 7);
      const half = ((mark % 10 ? 5 : 8) + 8 * near) * unit;
      const passed = mark && Math.sign(mark) === Math.sign(at) && Math.abs(mark) <= Math.abs(at);
      pen.globalAlpha = passed ? 1 : mark % 10 ? 0.2 + 0.25 * near : 0.45;
      pen.strokeStyle = ink;
      pen.beginPath();
      pen.moveTo(wide / 2 + off * gap, tall / 2 - half);
      pen.lineTo(wide / 2 + off * gap, tall / 2 + half);
      pen.stroke();
    }
    pen.globalAlpha = 1;
    pen.strokeStyle = needle;
    pen.lineWidth = 2.5 * unit;
    pen.beginPath();
    pen.moveTo(wide / 2, 4 * unit);
    pen.lineTo(wide / 2, tall - 4 * unit);
    pen.stroke();
  }

  function show() {
    const value = Math.round(inRange(at));
    if (values[set] !== value || !output.dataset.ready) {
      values[set] = value;
      output.dataset.ready = "";
      output.textContent = (value > 0 ? "+" : value < 0 ? "\u2212" : "") + Math.abs(value);
      ruler.setAttribute("aria-valuenow", value);
      tabs.find((tab) => tab.dataset.set === set).toggleAttribute("data-changed", value !== 0);
      root.style.setProperty("--" + set, value);
      root.style.setProperty("--strength", Math.abs(values.warmth ?? 0) / 62);
      root.style.setProperty("--wash", (values.warmth ?? 0) < 0 ? "#0066ff" : "#ff8a00");
      onChange?.(set, value);
    }
    draw();
  }

  // After it is let go: glide, slow down, then a soft spring onto the nearest mark.
  function step() {
    if (held) speed *= 0.8; // Holding still before letting go means stop here.
    else {
      if (Math.abs(speed) > 0.12) {
        at += speed;
        speed *= at < min || at > max ? 0.6 : 0.94;
        goal = Math.round(inRange(at));
      } else {
        speed = 0;
        at += (goal - at) * 0.22;
        if (Math.abs(goal - at) < 0.004) at = goal;
      }
    }
    show();
    running = held || at !== goal || speed ? requestAnimationFrame(step) : 0;
  }
  const go = () => (running ||= requestAnimationFrame(step));

  function to(value) {
    goal = Math.round(inRange(value));
    speed = 0;
    if (calm.matches) at = goal;
    go();
  }

  const down = (event) => {
    held = { x: event.clientX, from: at, last: event.clientX, moved: false };
    speed = 0;
    ruler.setPointerCapture(event.pointerId);
    go();
  };
  const move = (event) => {
    if (!held) return;
    const pulled = held.from - (event.clientX - held.x) / gap;
    // Past either end it follows the hand at a third of the pace.
    at = pulled > max ? max + (pulled - max) / 3 : pulled < min ? min + (pulled - min) / 3 : pulled;
    speed = speed * 0.4 - ((event.clientX - held.last) / gap) * 0.6;
    held.last = event.clientX;
    held.moved ||= Math.abs(event.clientX - held.x) > 3;
  };
  const up = (event) => {
    if (!held) return;
    const { moved } = held;
    held = null;
    const box = ruler.getBoundingClientRect();
    if (!moved) to(at + (event.clientX - box.left - box.width / 2) / gap);
    else if (calm.matches) to(at);
    else goal = Math.round(inRange(at));
  };
  const key = (event) => {
    const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[event.key];
    const place = by ? goal + by : event.key === "Home" ? min : event.key === "End" ? max : null;
    if (place === null) return;
    event.preventDefault();
    to(place);
  };
  const reset = () => to(0);
  const pick = (event) => {
    const tab = event.currentTarget;
    tabs.forEach((item) => item.setAttribute("aria-pressed", item === tab));
    ruler.setAttribute("aria-label", tab.textContent);
    // The ruler rolls from where this one was to where that one is.
    set = tab.dataset.set;
    const value = values[set];
    delete output.dataset.ready;
    const was = at;
    at = value;
    show();
    at = was;
    held = null;
    speed = 0;
    goal = value;
    const from = performance.now();
    cancelAnimationFrame(running);
    const roll = (now) => {
      const time = calm.matches ? 1 : Math.min(1, (now - from) / 380);
      at = was + (value - was) * (1 - (1 - time) ** 4);
      draw();
      running = time < 1 ? requestAnimationFrame(roll) : 0;
    };
    running = requestAnimationFrame(roll);
  };

  ruler.addEventListener("pointerdown", down);
  ruler.addEventListener("pointermove", move);
  ruler.addEventListener("pointerup", up);
  ruler.addEventListener("pointercancel", up);
  ruler.addEventListener("dblclick", reset);
  ruler.addEventListener("transitionend", draw);
  ruler.addEventListener("keydown", key);
  tabs.forEach((tab) => tab.addEventListener("click", pick));
  const sized = new ResizeObserver(draw);
  sized.observe(ruler);
  show();
  return () => {
    cancelAnimationFrame(running);
    sized.disconnect();
    ruler.removeEventListener("pointerdown", down);
    ruler.removeEventListener("pointermove", move);
    ruler.removeEventListener("pointerup", up);
    ruler.removeEventListener("pointercancel", up);
    ruler.removeEventListener("dblclick", reset);
    ruler.removeEventListener("transitionend", draw);
    ruler.removeEventListener("keydown", key);
    tabs.forEach((tab) => tab.removeEventListener("click", pick));
  };
}
