const STATES = [["idle", "Ask me something"], ["listening", "Listening"], ["thinking", "Thinking"], ["talking", "Speaking"]];
const TICKS = 60;

// `set("thinking", "Thinking")` changes it. Give it `level`, a function that returns how loud things are from
// 0 to 1, to move with a real voice. As a button, a press moves on to the next of `states`.
export function assistantRing(root, { states = STATES, level, press = true } = {}) {
  const canvas = root.querySelector("canvas");
  const word = root.querySelector("span");
  const pen = canvas.getContext("2d");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const long = new Float32Array(TICKS).fill(0.15); // How long each tick is now, and how dark.
  const dark = new Float32Array(TICKS).fill(0.4);
  let frame = 0;
  let seen = false;
  let ink = "#171717";
  let size = 0;
  let last = 0;

  // Where each tick wants to be. `turn` goes round from 0 to 1, starting at the top.
  function wish(state, turn, now) {
    const across = Math.abs(turn - 0.5) * 2; // The same on the left and on the right.
    if (state === "thinking") {
      const behind = (now * 0.62 - turn + 10) % 1;
      const tail = Math.max(0, 1 - behind * 1.7);
      return [0.14 + tail * tail * 0.42, 0.16 + tail * 0.84];
    }
    if (state === "listening" || state === "talking") {
      const talking = state === "talking";
      const wave = Math.sin(across * 9 + now * 5.1) * 0.5 + Math.sin(across * 17 - now * 7.3) * 0.3 + Math.sin(across * 5 - now * 3.1) * 0.4;
      const loud = level ? level() : 0.55 + 0.45 * Math.sin(now * 2.3) * Math.sin(now * 1.1 + 1);
      const swell = Math.max(0, wave + 0.35) * (talking ? 0.35 + loud * 0.75 : 0.12 + loud * 0.3);
      return [0.12 + swell, Math.min(1, (talking ? 0.5 : 0.35) + swell * 1.6)];
    }
    return [0.15 + 0.035 * Math.sin(now * 1.6), state === "idle" ? 0.34 : 0.3];
  }
  function draw(time) {
    const now = time / 1000;
    const ease = 1 - Math.exp(-Math.min(0.05, now - last || 0.016) * 11);
    last = now;
    pen.clearRect(0, 0, size, size);
    pen.strokeStyle = ink;
    pen.lineCap = "round";
    pen.lineWidth = size * 0.0115;
    const middle = size / 2;
    const inner = size * 0.33;
    for (let n = 0; n < TICKS; n += 1) {
      const [far, tone] = wish(root.dataset.state, n / TICKS, calm.matches ? 1 : now);
      const step = calm.matches ? 1 : ease;
      long[n] += (far - long[n]) * step;
      dark[n] += (tone - dark[n]) * step;
      const angle = (n / TICKS) * Math.PI * 2 - Math.PI / 2;
      const x = Math.cos(angle);
      const y = Math.sin(angle);
      const outer = inner + Math.min(1, long[n]) * size * 0.135;
      pen.globalAlpha = dark[n];
      pen.beginPath();
      pen.moveTo(middle + x * inner, middle + y * inner);
      pen.lineTo(middle + x * outer, middle + y * outer);
      pen.stroke();
    }
    frame = 0;
    if (seen && !calm.matches) frame = requestAnimationFrame(draw);
  }
  const again = () => {
    ink = getComputedStyle(root).color;
    if (!frame) frame = requestAnimationFrame(draw);
  };
  function set(state, words) {
    root.dataset.state = state;
    if (words !== word.textContent) {
      word.textContent = words;
      if (!calm.matches) word.animate([{ opacity: 0, filter: "blur(6px)" }, { opacity: 1, filter: "none" }], { duration: 420, easing: "cubic-bezier(.22,1,.36,1)" });
    }
    again();
  }
  const next = () => {
    const at = states.findIndex(([state]) => state === root.dataset.state);
    set(...states[(at + 1) % states.length]);
  };
  const fit = new ResizeObserver(() => {
    size = Math.round(root.clientWidth * Math.min(2, devicePixelRatio || 1));
    canvas.width = canvas.height = size;
    again();
  });
  // Nothing is drawn while it is out of sight.
  const watch = new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    if (seen) again();
  });
  fit.observe(root);
  watch.observe(root);
  root.addEventListener("transitionend", again);
  if (press) root.addEventListener("click", next);
  const stop = () => {
    seen = false;
    cancelAnimationFrame(frame);
    fit.disconnect();
    watch.disconnect();
    root.removeEventListener("transitionend", again);
    root.removeEventListener("click", next);
  };
  stop.set = set;
  return stop;
}
